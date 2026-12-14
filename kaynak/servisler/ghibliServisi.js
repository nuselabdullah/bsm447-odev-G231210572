// Studio Ghibli API adresi
export const API_ADRESI = 'https://ghibliapi.vercel.app/films';

// İstek zaman aşımı süresi (12 saniye)
export const ISTEK_ZAMAN_ASIMI_MS = 12000;

export const VARSAYILAN_AG_HATASI =
  'Filmler yüklenemedi. Lütfen internet bağlantınızı kontrol edin.';

// API'den filmleri çeker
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
    yanit = await fetch(adres, { signal: iptalKontrolcusu.signal });
  } catch (hata) {
    if (hata?.name === 'AbortError') {
      throw new Error(
        'Bağlantı zaman aşımına uğradı. Lütfen internet bağlantınızı kontrol edin.'
      );
    }
    throw new Error(VARSAYILAN_AG_HATASI);
  } finally {
    clearTimeout(zamanlayici);
  }

  if (!yanit.ok) {
    throw new Error(`Sunucu hatası (${yanit.status}). Lütfen tekrar deneyin.`);
  }

  let veri;
  try {
    veri = await yanit.json();
  } catch (hata) {
    throw new Error('Veri okunamadı. Lütfen tekrar deneyin.');
  }

  if (!Array.isArray(veri)) {
    throw new Error('Beklenmeyen veri formatı alındı.');
  }

  return veri;
};
