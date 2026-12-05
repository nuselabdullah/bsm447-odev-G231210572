// Gerekli React hook'ları ve Context API
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

// AsyncStorage servis ve saf kayıt yardımcıları
import {
  kayitliFilmleriOku,
  kayitliFilmleriYaz,
} from '../servisler/kayitServisi';
import {
  filmKayitliMi,
  listedenFilmCikar,
  listeyeFilmEkle,
} from '../yardimcilar/kayitYardimcisi';

// Kaydedilen filmleri tüm ekranlar ve alt sekme rozetiyle paylaşan Context
const KayitBaglami = createContext(null);

export function KayitSaglayici({ children }) {
  const [kaydedilenFilmler, setKaydedilenFilmler] = useState([]);
  const [kayitlarYukleniyor, setKayitlarYukleniyor] = useState(true);

  // Hızlı art arda dokunmalarda aynı filmin iki kez eklenmesini önleyen referans
  const guncelListeRef = useRef([]);

  // Uygulama ilk açıldığında AsyncStorage'daki gerçek kayıtları oku
  useEffect(() => {
    let aktifMi = true;

    const kayitlariYukle = async () => {
      const okunanFilmler = await kayitliFilmleriOku();

      if (aktifMi) {
        guncelListeRef.current = okunanFilmler;
        setKaydedilenFilmler(okunanFilmler);
        setKayitlarYukleniyor(false);
      }
    };

    kayitlariYukle();

    return () => {
      aktifMi = false;
    };
  }, []);

  // Yeni film kaydet (API id alanına göre tekrar kayıt engellenir)
  const filmKaydet = useCallback(async (film) => {
    const { yeniListe, eklendiMi } = listeyeFilmEkle(
      guncelListeRef.current,
      film
    );

    if (!eklendiMi) {
      return false;
    }

    // Önce ekrandaki listeyi ve sekme rozetini anında güncelle
    guncelListeRef.current = yeniListe;
    setKaydedilenFilmler(yeniListe);

    // Ardından AsyncStorage'a kalıcı olarak yaz
    await kayitliFilmleriYaz(yeniListe);
    return true;
  }, []);

  // Kaydedilen filmi id alanına göre çıkar
  const filmCikar = useCallback(async (filmId) => {
    const { yeniListe, cikarildiMi } = listedenFilmCikar(
      guncelListeRef.current,
      filmId
    );

    if (!cikarildiMi) {
      return false;
    }

    // Önce ekrandaki listeyi ve sekme rozetini anında güncelle
    guncelListeRef.current = yeniListe;
    setKaydedilenFilmler(yeniListe);

    // Ardından güncel listeyi AsyncStorage'a yaz
    await kayitliFilmleriYaz(yeniListe);
    return true;
  }, []);

  // Verilen film id'sinin kayıtlı olup olmadığını sorgula
  const filmKayitliMiKontrol = useCallback(
    (filmId) => filmKayitliMi(kaydedilenFilmler, filmId),
    [kaydedilenFilmler]
  );

  // Kaydet / Çıkar arasında geçiş yapan yardımcı fonksiyon
  const kayitDurumunuDegistir = useCallback(
    async (film) => {
      if (!film || !film.id) {
        return false;
      }

      if (filmKayitliMi(guncelListeRef.current, film.id)) {
        await filmCikar(film.id);
        return false;
      }

      await filmKaydet(film);
      return true;
    },
    [filmCikar, filmKaydet]
  );

  // Ek Kural 10: Gerçek kayıt sayısı her zaman state'in uzunluğundan hesaplanır
  const kaydedilenSayisi = kaydedilenFilmler.length;

  return (
    <KayitBaglami.Provider
      value={{
        kaydedilenFilmler,
        kaydedilenSayisi,
        kayitlarYukleniyor,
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

// Ekran ve navigasyon bileşenlerinden kayıt verilerine kolay erişim hook'u
export const useKayitlar = () => {
  const baglam = useContext(KayitBaglami);

  if (!baglam) {
    throw new Error('useKayitlar yalnızca KayitSaglayici içinde kullanılabilir.');
  }

  return baglam;
};
