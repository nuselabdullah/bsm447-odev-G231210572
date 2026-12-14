import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { acikTema, koyuTema } from '../sabitler/tema';

export const TEMA_ANAHTARI = '@GhibliArsivi:temaModu';

const TemaBaglami = createContext(null);

export function TemaSaglayici({ children }) {
  const [koyuMod, setKoyuMod] = useState(false);

  // Uygulama açıldığında kaydedilmiş tema tercihini oku
  useEffect(() => {
    const temayiYukle = async () => {
      try {
        const kayitliTema = await AsyncStorage.getItem(TEMA_ANAHTARI);
        if (kayitliTema === 'koyu') {
          setKoyuMod(true);
        } else if (kayitliTema === 'acik') {
          setKoyuMod(false);
        }
      } catch (hata) {
        console.log('Tema okuma hatası:', hata);
      }
    };

    temayiYukle();
  }, []);

  // Tema değiştir ve AsyncStorage'a kaydet
  const temaDegistir = async (yeniKoyuMod) => {
    const hedefMod =
      typeof yeniKoyuMod === 'boolean' ? yeniKoyuMod : !koyuMod;
    setKoyuMod(hedefMod);

    try {
      await AsyncStorage.setItem(TEMA_ANAHTARI, hedefMod ? 'koyu' : 'acik');
    } catch (hata) {
      console.log('Tema yazma hatası:', hata);
    }
  };

  const aktifTema = koyuMod ? koyuTema : acikTema;

  return (
    <TemaBaglami.Provider value={{ koyuMod, aktifTema, temaDegistir }}>
      {children}
    </TemaBaglami.Provider>
  );
}

export const useTema = () => {
  const baglam = useContext(TemaBaglami);

  if (!baglam) {
    throw new Error('useTema yalnızca TemaSaglayici içinde kullanılabilir.');
  }

  return baglam;
};
