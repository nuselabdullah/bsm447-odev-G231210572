// Kalıcı yerel depolama paketi
import AsyncStorage from '@react-native-async-storage/async-storage';

// Tekilleştirme yardımcısı
import { filmleriTekillestir } from '../yardimcilar/kayitYardimcisi';

// AsyncStorage içinde kayıtların tutulacağı benzersiz anahtar
export const KAYIT_ANAHTARI = '@GhibliArsivi:kaydedilenFilmler';

/**
 * Uygulama açıldığında kaydedilen filmleri AsyncStorage'dan okur.
 * Bozuk veya yinelenen veri varsa temizleyip güvenli dizi döndürür.
 *
 * @returns {Promise<Array>} Kaydedilen filmler dizisi
 */
export const kayitliFilmleriOku = async () => {
  try {
    const hamVeri = await AsyncStorage.getItem(KAYIT_ANAHTARI);

    if (!hamVeri) {
      return [];
    }

    const cozulmusVeri = JSON.parse(hamVeri);
    return filmleriTekillestir(cozulmusVeri);
  } catch (hata) {
    console.log('AsyncStorage okuma hatası:', hata);
    return [];
  }
};

/**
 * Kaydedilen filmler listesini JSON metnine çevirerek AsyncStorage'a yazar.
 *
 * @param {Array} filmler - Kaydedilecek film dizisi
 * @returns {Promise<boolean>} Yazma işlemi başarılıysa true
 */
export const kayitliFilmleriYaz = async (filmler) => {
  try {
    const tekilFilmler = filmleriTekillestir(filmler);
    await AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(tekilFilmler));
    return true;
  } catch (hata) {
    console.log('AsyncStorage yazma hatası:', hata);
    return false;
  }
};
