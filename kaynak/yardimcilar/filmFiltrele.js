// 2001 ve sonrası filmler için başlangıç yılı
export const BASLANGIC_YILI = 2001;
export const SAYFA_BOYUTU = 10;
export const SON_ARAMA_SINIRI = 5;

// Yalnızca 2001 ve sonrasında çıkan filmleri döndürür
export const ikiBinBirVeSonrasiFilmleriFiltrele = (tumFilmler) => {
  if (!Array.isArray(tumFilmler)) {
    return [];
  }

  return tumFilmler.filter((film) => {
    const yil = Number(film?.release_date);
    return !Number.isNaN(yil) && yil >= BASLANGIC_YILI;
  });
};

// Arama yaparken büyük/küçük harf ve Türkçe karakter farkını kaldırır
export const metniNormallestir = (metin) => {
  if (!metin || typeof metin !== 'string') {
    return '';
  }

  return metin
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
};

// Film adına göre arama yapar
export const filmleriAdaGoreAra = (filmler, aramaMetni) => {
  if (!Array.isArray(filmler)) {
    return [];
  }

  const aranan = metniNormallestir(aramaMetni);

  if (aranan === '') {
    return filmler;
  }

  return filmler.filter((film) => {
    const baslik = metniNormallestir(film?.title);
    return baslik.includes(aranan);
  });
};

// Asıl diziyi bozmadan ada göre A→Z veya Z→A sıralar
export const filmleriAdaGoreSirala = (filmler, yon = 'AZ') => {
  if (!Array.isArray(filmler)) {
    return [];
  }

  const kopya = [...filmler];
  kopya.sort((a, b) => {
    const adA = String(a?.title || '');
    const adB = String(b?.title || '');
    const karsilastirma = adA.localeCompare(adB, 'tr', { sensitivity: 'base' });
    return yon === 'ZA' ? -karsilastirma : karsilastirma;
  });

  return kopya;
};

// 10'ar 10'ar gösterme için listenin ilk gorunenSayi kadarını döndürür
export const sayfaliFilmleriAl = (filmler, gorunenSayi = SAYFA_BOYUTU) => {
  if (!Array.isArray(filmler)) {
    return [];
  }

  const limit = Math.max(SAYFA_BOYUTU, Number(gorunenSayi) || SAYFA_BOYUTU);
  return filmler.slice(0, limit);
};

// Arama geçmişini tekrar etmeden ve en fazla 5 öğeyle temizler
export const aramaGecmisiTemizle = (gecmis, sinir = SON_ARAMA_SINIRI) => {
  if (!Array.isArray(gecmis)) {
    return [];
  }

  const gorulenler = new Set();
  const sonuc = [];

  for (const oge of gecmis) {
    if (typeof oge !== 'string') {
      continue;
    }

    const temiz = oge.trim();
    const anahtar = metniNormallestir(temiz);
    if (!temiz || gorulenler.has(anahtar)) {
      continue;
    }

    gorulenler.add(anahtar);
    sonuc.push(temiz);

    if (sonuc.length >= sinir) {
      break;
    }
  }

  return sonuc;
};

// Yeni arama terimini tekrar oluşturmadan geçmişin başına ekler (maksimum 5)
export const aramaGecmisineEkle = (
  mevcutGecmis,
  yeniArama,
  sinir = SON_ARAMA_SINIRI
) => {
  if (typeof yeniArama !== 'string') {
    return aramaGecmisiTemizle(mevcutGecmis, sinir);
  }

  const temiz = yeniArama.trim();
  if (!temiz) {
    return aramaGecmisiTemizle(mevcutGecmis, sinir);
  }

  return aramaGecmisiTemizle([temiz, ...(mevcutGecmis || [])], sinir);
};
