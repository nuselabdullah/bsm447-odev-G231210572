import AsyncStorage from '@react-native-async-storage/async-storage';
import { filmleriTekillestir } from '../yardimcilar/kayitYardimcisi';

// Kayıtların tutulacağı anahtar
export const KAYIT_ANAHTARI = '@GhibliArsivi:kaydedilenFilmler';

// AsyncStorage'dan kaydedilen filmleri okur
export const kayitliFilmleriOku = async () => {
  try {
    const kayitliMetin = await AsyncStorage.getItem(KAYIT_ANAHTARI);

    if (!kayitliMetin) {
      return { basarili: true, veri: [], hataMesaji: null };
    }

    const liste = JSON.parse(kayitliMetin);
    return { basarili: true, veri: filmleriTekillestir(liste), hataMesaji: null };
  } catch (hata) {
    console.log('Kayıt okuma hatası:', hata);
    return {
      basarili: false,
      veri: [],
      hataMesaji: 'Kaydedilen filmler okunamadı. Lütfen tekrar deneyin.',
    };
  }
};

// Kaydedilen filmleri AsyncStorage'a yazar
export const kayitliFilmleriYaz = async (filmler) => {
  try {
    const tekilListe = filmleriTekillestir(filmler);
    await AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(tekilListe));
    return { basarili: true, hataMesaji: null };
  } catch (hata) {
    console.log('Kayıt yazma hatası:', hata);
    return {
      basarili: false,
      hataMesaji: 'Değişiklik kaydedilemedi. Lütfen tekrar deneyin.',
    };
  }
};
