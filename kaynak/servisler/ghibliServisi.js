// Studio Ghibli API adresi (tüm filmlerin JSON listesini döndürür)
export const API_ADRESI = 'https://ghibliapi.vercel.app/films';

// Ağ yanıtı çok uzun sürerse isteği iptal etmek için zaman aşımı (12 saniye)
export const ISTEK_ZAMAN_ASIMI_MS = 12000;

// Varsayılan kullanıcı dostu Türkçe ağ hatası mesajı
export const VARSAYILAN_AG_HATASI =
  'Filmler yüklenemedi. Lütfen internet bağlantınızı kontrol edin.';

/**
 * API'den filmleri çeken, zaman aşımı ve tüm hata türlerine karşı
 * korumalı asenkron servis fonksiyonu.
 *
 * @param {string} [adres=API_ADRESI] - İstek atılacak API adresi
 * @param {number} [zamanAsimiMs=ISTEK_ZAMAN_ASIMI_MS] - İstek zaman aşımı süresi
 * @returns {Promise<Array>} Film listesi
 */
export const filmleriGetir = async (
  adres = API_ADRESI,
  zamanAsimiMs = ISTEK_ZAMAN_ASIMI_MS
) => {
  const iptalKontrolcusu = new AbortController();
  const zamanlayici = setTimeout(() => {
    iptalKontrolcusu.abort();
  }, zamanAsimiMs);

  let yanit;

  try {
    // 1. Sunucuya zaman aşımı korumalı HTTP GET isteği gönder
    yanit = await fetch(adres, { signal: iptalKontrolcusu.signal });
  } catch (agHatasi) {
    if (agHatasi?.name === 'AbortError') {
      throw new Error(
        'Bağlantı zaman aşımına uğradı. Lütfen internet bağlantınızı kontrol edin.'
      );
    }

    throw new Error(VARSAYILAN_AG_HATASI);
  } finally {
    clearTimeout(zamanlayici);
  }

  // 2. HTTP durum kodunu kontrol et (200-299 arası değilse anlamlı Türkçe hata fırlat)
  if (!yanit.ok) {
    throw new Error(
      `Sunucuya şu an ulaşılamıyor (Hata kodu: ${yanit.status}). Lütfen daha sonra tekrar deneyin.`
    );
  }

  // 3. Gelen JSON metnini güvenli şekilde JavaScript dizisine dönüştür
  let veri;
  try {
    veri = await yanit.json();
  } catch (_jsonHatasi) {
    throw new Error(
      'Sunucudan gelen film verisi okunamadı. Lütfen tekrar deneyin.'
    );
  }

  // 4. Beklenen veri tipinin dizi olduğunu doğrula
  if (!Array.isArray(veri)) {
    throw new Error(
      'Sunucudan beklenen film listesi alınamadı. Lütfen tekrar deneyin.'
    );
  }

  return veri;
};
