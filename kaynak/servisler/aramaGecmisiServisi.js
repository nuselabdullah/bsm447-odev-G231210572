import AsyncStorage from '@react-native-async-storage/async-storage';
import { aramaGecmisiTemizle } from '../yardimcilar/filmFiltrele';

export const ARAMA_GECMISI_ANAHTARI = '@GhibliArsivi:sonAramalar';

// Kayıtlı son 5 aramayı AsyncStorage'dan okur
export const aramaGecmisiniOku = async () => {
  try {
    const hamMetin = await AsyncStorage.getItem(ARAMA_GECMISI_ANAHTARI);
    if (!hamMetin) {
      return [];
    }
    const liste = JSON.parse(hamMetin);
    return aramaGecmisiTemizle(liste);
  } catch (hata) {
    console.log('Arama geçmişi okuma hatası:', hata);
    return [];
  }
};

// Son 5 aramayı AsyncStorage'a kaydeder
export const aramaGecmisiniYaz = async (gecmis) => {
  try {
    const temizListe = aramaGecmisiTemizle(gecmis);
    await AsyncStorage.setItem(
      ARAMA_GECMISI_ANAHTARI,
      JSON.stringify(temizListe)
    );
    return true;
  } catch (hata) {
    console.log('Arama geçmişi yazma hatası:', hata);
    return false;
  }
};
