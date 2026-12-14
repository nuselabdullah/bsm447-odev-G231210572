import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  kayitliFilmleriOku,
  kayitliFilmleriYaz,
} from '../servisler/kayitServisi';
import {
  filmKayitliMi,
  listedenFilmCikar,
  listeyeFilmEkle,
} from '../yardimcilar/kayitYardimcisi';

const KayitBaglami = createContext(null);

export function KayitSaglayici({ children }) {
  // 1. DURUM (STATE)
  const [kaydedilenFilmler, setKaydedilenFilmler] = useState([]);
  const [kayitlarYukleniyor, setKayitlarYukleniyor] = useState(true);
  const [kayitHatasi, setKayitHatasi] = useState(null);

  const guncelListeRef = useRef([]);
  const ilkYuklemeRef = useRef(null);
  const islemSirasiRef = useRef(Promise.resolve());

  // 2. KAYITLARI OKUMA
  const kayitlariYenidenYukle = async () => {
    setKayitlarYukleniyor(true);
    setKayitHatasi(null);

    const okuma = kayitliFilmleriOku();
    ilkYuklemeRef.current = okuma;
    const sonuc = await okuma;

    if (sonuc.basarili) {
      guncelListeRef.current = sonuc.veri;
      setKaydedilenFilmler(sonuc.veri);
    } else {
      setKayitHatasi(sonuc.hataMesaji);
    }

    setKayitlarYukleniyor(false);
  };

  useEffect(() => {
    kayitlariYenidenYukle();
  }, []);

  const kayitHatasiniTemizle = () => {
    setKayitHatasi(null);
  };

  // Depolama işlemlerini sırayla çalıştırır, hata olursa eski listeye döner
  const kayitGuncelle = (hesapla, hataMesaji) => {
    const islem = islemSirasiRef.current.then(async () => {
      if (ilkYuklemeRef.current) {
        await ilkYuklemeRef.current;
      }

      const oncekiListe = guncelListeRef.current;
      const { yeniListe, degisti } = hesapla(oncekiListe);

      if (!degisti) {
        return false;
      }

      setKayitHatasi(null);
      guncelListeRef.current = yeniListe;
      setKaydedilenFilmler(yeniListe);

      const yazma = await kayitliFilmleriYaz(yeniListe);
      if (!yazma.basarili) {
        guncelListeRef.current = oncekiListe;
        setKaydedilenFilmler(oncekiListe);
        setKayitHatasi(hataMesaji);
        return false;
      }

      return true;
    });

    islemSirasiRef.current = islem.catch(() => {});
    return islem;
  };

  // Yeni film kaydet
  const filmKaydet = (film) =>
    kayitGuncelle(
      (onceki) => {
        const { yeniListe, eklendiMi } = listeyeFilmEkle(onceki, film);
        return { yeniListe, degisti: eklendiMi };
      },
      'Film kaydedilemedi. Lütfen tekrar deneyin.'
    );

  // Kayıtlı filmi çıkar
  const filmCikar = (filmId) =>
    kayitGuncelle(
      (onceki) => {
        const { yeniListe, cikarildiMi } = listedenFilmCikar(onceki, filmId);
        return { yeniListe, degisti: cikarildiMi };
      },
      'Film kaydedilenlerden çıkarılamadı. Lütfen tekrar deneyin.'
    );

  const filmKayitliMiKontrol = (filmId) =>
    filmKayitliMi(kaydedilenFilmler, filmId);

  const kayitDurumunuDegistir = async (film) => {
    if (!film || !film.id) {
      return false;
    }

    if (ilkYuklemeRef.current) {
      await ilkYuklemeRef.current;
    }

    if (filmKayitliMi(guncelListeRef.current, film.id)) {
      const cikarildi = await filmCikar(film.id);
      return !cikarildi;
    }

    return await filmKaydet(film);
  };

  return (
    <KayitBaglami.Provider
      value={{
        kaydedilenFilmler,
        kaydedilenSayisi: kaydedilenFilmler.length,
        kayitlarYukleniyor,
        kayitHatasi,
        kayitlariYenidenYukle,
        kayitHatasiniTemizle,
        filmKaydet,
        filmCikar,
        filmKayitliMiKontrol,
        kayitDurumunuDegistir,
      }}
    >
      {children}
    </KayitBaglami.Provider>
  );
}

export const useKayitlar = () => {
  const baglam = useContext(KayitBaglami);

  if (!baglam) {
    throw new Error('useKayitlar yalnızca KayitSaglayici içinde kullanılabilir.');
  }

  return baglam;
};
