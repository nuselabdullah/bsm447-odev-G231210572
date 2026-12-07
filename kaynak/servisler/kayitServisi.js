// Kalıcı yerel depolama paketi
import AsyncStorage from '@react-native-async-storage/async-storage';

// Tekilleştirme yardımcısı
import { filmleriTekillestir } from '../yardimcilar/kayitYardimcisi';

// AsyncStorage içinde kayıtların tutulacağı benzersiz anahtar
export const KAYIT_ANAHTARI = '@GhibliArsivi:kaydedilenFilmler';

// Kullanıcı dostu Türkçe depolama hata mesajları
export const OKUMA_HATASI_MESAJI =
  'Kaydedilen filmler okunamadı. Lütfen tekrar deneyin.';
export const YAZMA_HATASI_MESAJI =
  'Değişiklik kaydedilemedi. Lütfen cihaz depolama alanınızı kontrol edip tekrar deneyin.';

/**
 * Uygulama açıldığında kaydedilen filmleri AsyncStorage'dan okur.
 * Hata durumunda uygulamayı çökertmez; Türkçe hata bilgisiyle güvenli sonuç döndürür.
 *
 * @returns {Promise<{ basarili: boolean, veri: Array, hataMesaji: string|null }>}
 */
export const kayitliFilmleriOku = async () => {
  try {
    const hamVeri = await AsyncStorage.getItem(KAYIT_ANAHTARI);

    if (!hamVeri) {
      return { basarili: true, veri: [], hataMesaji: null };
    }

    const cozulmusVeri = JSON.parse(hamVeri);
    const tekilListe = filmleriTekillestir(cozulmusVeri);

    return { basarili: true, veri: tekilListe, hataMesaji: null };
  } catch (hata) {
    console.log('AsyncStorage okuma hatası:', hata);
    return { basarili: false, veri: [], hataMesaji: OKUMA_HATASI_MESAJI };
  }
};

/**
 * Kaydedilen filmler listesini JSON metnine çevirerek AsyncStorage'a yazar.
 * Yazma hatası durumunda uygulamayı çökertmez ve Türkçe hata mesajı döndürür.
 *
 * @param {Array} filmler - Kaydedilecek film dizisi
 * @returns {Promise<{ basarili: boolean, hataMesaji: string|null }>}
 */
export const kayitliFilmleriYaz = async (filmler) => {
  try {
    const tekilFilmler = filmleriTekillestir(filmler);
    await AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(tekilFilmler));
    return { basarili: true, hataMesaji: null };
  } catch (hata) {
    console.log('AsyncStorage yazma hatası:', hata);
    return { basarili: false, hataMesaji: YAZMA_HATASI_MESAJI };
  }
};
