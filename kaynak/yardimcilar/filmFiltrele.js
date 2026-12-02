// Varyant K23-b gereksinimi: Yalnızca 2001 ve sonrasında yayımlanan filmler
export const BASLANGIC_YILI = 2001;

/**
 * API'den gelen film listesini yalnızca 2001 ve sonrası (2001 dahil)
 * olacak şekilde sayısal yıl karşılaştırmasıyla filtreler.
 *
 * @param {Array} tumFilmler - API'den gelen ham film dizisi
 * @returns {Array} 2001 ve sonrasında yayımlanan filmlerin yeni dizisi
 */
export const ikiBinBirVeSonrasiFilmleriFiltrele = (tumFilmler) => {
  if (!Array.isArray(tumFilmler)) {
    return [];
  }

  // filter() metodu, koşulu sağlayan öğelerle YENİ bir dizi döndürür
  const filtrelenenFilmler = tumFilmler.filter((film) => {
    // release_date alanı API'den metin ("2001") olarak gelir; sayıya çeviriyoruz
    const yayinYili = Number(film?.release_date);

    // Geçerli bir sayı mı ve 2001 veya daha büyük mü kontrol et (2001 dahil)
    const gecerliYilMi = !Number.isNaN(yayinYili);
    return gecerliYilMi && yayinYili >= BASLANGIC_YILI;
  });

  return filtrelenenFilmler;
};

/**
 * Metni büyük/küçük harf duyarsız ve Türkçe karakterlerle uyumlu
 * arama yapabilmek için standart (normalize) biçime dönüştürür.
 *
 * Örnek: "SPİRİTED" -> "spirited", "RÜZGAR" -> "ruzgar"
 *
 * @param {string} metin - Dönüştürülecek metin
 * @returns {string} Küçük harfe çevrilmiş ve normalize edilmiş metin
 */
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

/**
 * Verilen film listesinde film adına (title) göre büyük/küçük harf duyarsız
 * ve Türkçe karakter destekli arama yapar.
 *
 * Not: 2001 sonrası filtresinin bozulmaması için yalnızca 2001+
 * filtrelenmiş film listesi ile çağrılır.
 *
 * @param {Array} filmler - 2001 ve sonrası filtrelenmiş film listesi
 * @param {string} aramaMetni - Kullanıcının arama kutusuna yazdığı metin
 * @returns {Array} Arama metniyle eşleşen filmler
 */
export const filmleriAdaGoreAra = (filmler, aramaMetni) => {
  if (!Array.isArray(filmler)) {
    return [];
  }

  const temizAramaMetni = metniNormallestir(aramaMetni);

  // Arama kutusu boşsa (veya sadece boşluk varsa) 2001+ tüm filmleri göster
  if (temizAramaMetni === '') {
    return filmler;
  }

  return filmler.filter((film) => {
    const filmAdi = metniNormallestir(film?.title);
    return filmAdi.includes(temizAramaMetni);
  });
};
