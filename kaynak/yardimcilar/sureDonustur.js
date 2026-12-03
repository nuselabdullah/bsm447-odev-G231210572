// Yüksek puan yeşil rozet sınırı
export const YUKSEK_PUAN_SINIRI = 90;

/**
 * Dakika cinsinden gelen film süresini "X sa Y dk" formatına dönüştürür.
 * Örnekler:
 *   124  -> "2 sa 4 dk"
 *   120  -> "2 sa"
 *   45   -> "45 dk"
 *
 * @param {string|number} dakikaDegeri - API'den gelen running_time değeri
 * @returns {string} Biçimlendirilmiş süre metni
 */
export const sureyiSaatDakikaFormatinaDonustur = (dakikaDegeri) => {
  const toplamDakika = Number(dakikaDegeri);

  if (!Number.isFinite(toplamDakika) || toplamDakika <= 0) {
    return 'Bilinmiyor';
  }

  const yuvarlanmisDakika = Math.round(toplamDakika);
  const saat = Math.floor(yuvarlanmisDakika / 60);
  const kalanDakika = yuvarlanmisDakika % 60;

  if (saat > 0 && kalanDakika > 0) {
    return `${saat} sa ${kalanDakika} dk`;
  }

  if (saat > 0) {
    return `${saat} sa`;
  }

  return `${kalanDakika} dk`;
};

/**
 * Rotten Tomatoes puanı (rt_score) 90 veya üzerindeyse true döndürür.
 * 90'ın altındaysa veya geçersizse false döndürür.
 *
 * @param {string|number} puanDegeri - API'den gelen rt_score değeri
 * @returns {boolean} Yeşil rozet gösterilip gösterilmeyeceği
 */
export const yuksekPuanRozetiGosterilmeliMi = (puanDegeri) => {
  const sayisalPuan = Number(puanDegeri);
  return !Number.isNaN(sayisalPuan) && sayisalPuan >= YUKSEK_PUAN_SINIRI;
};
