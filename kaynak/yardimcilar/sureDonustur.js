export const YUKSEK_PUAN_SINIRI = 90;

// Dakika değerini "2 sa 4 dk" formatına çevirir
export const sureyiSaatDakikaFormatinaDonustur = (dakika) => {
  const toplamDakika = Number(dakika);

  if (!Number.isFinite(toplamDakika) || toplamDakika <= 0) {
    return 'Bilinmiyor';
  }

  const yuvarlanmis = Math.round(toplamDakika);
  const saat = Math.floor(yuvarlanmis / 60);
  const kalanDakika = yuvarlanmis % 60;

  if (saat > 0 && kalanDakika > 0) {
    return `${saat} sa ${kalanDakika} dk`;
  }

  if (saat > 0) {
    return `${saat} sa`;
  }

  return `${kalanDakika} dk`;
};

// Puan 90 ve üzeriyse true döner
export const yuksekPuanRozetiGosterilmeliMi = (puan) => {
  const sayi = Number(puan);
  return !Number.isNaN(sayi) && sayi >= YUKSEK_PUAN_SINIRI;
};

// Film paylaşım metnini oluşturur (ad + bağlantı veya kısa özet)
export const paylasimMetniOlustur = (film) => {
  if (!film || !film.title) {
    return 'Ghibli Arşivi';
  }

  const baslik = film.release_date
    ? `${film.title} (${film.release_date})`
    : film.title;

  const yonetmenSatiri = film.director ? `Yönetmen: ${film.director}` : '';
  const kisaOzet =
    typeof film.description === 'string' && film.description.trim().length > 0
      ? film.description.trim().slice(0, 160) +
        (film.description.trim().length > 160 ? '...' : '')
      : '';
  const baglanti =
    typeof film.url === 'string' && film.url.trim().length > 0
      ? film.url.trim()
      : '';

  const satirlar = [baslik];
  if (yonetmenSatiri) {
    satirlar.push(yonetmenSatiri);
  }
  if (kisaOzet) {
    satirlar.push(kisaOzet);
  }
  if (baglanti) {
    satirlar.push(`Bağlantı: ${baglanti}`);
  }

  return satirlar.join('\n\n');
};
