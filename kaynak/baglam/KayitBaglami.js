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
  const [kayitHatasi, setKayitHatasi] = useState(null);

  // Hızlı art arda dokunmalarda aynı filmin iki kez eklenmesini önleyen referans
  const guncelListeRef = useRef([]);
  const bilesenAktifRef = useRef(true);

  useEffect(() => {
    bilesenAktifRef.current = true;
    return () => {
      bilesenAktifRef.current = false;
    };
  }, []);

  // AsyncStorage'daki gerçek kayıtları oku (açılışta ve "Tekrar Dene" butonunda kullanılır)
  const kayitlariYenidenYukle = useCallback(async () => {
    setKayitlarYukleniyor(true);
    setKayitHatasi(null);

    const sonuc = await kayitliFilmleriOku();

    if (!bilesenAktifRef.current) {
      return;
    }

    if (sonuc.basarili) {
      guncelListeRef.current = sonuc.veri;
      setKaydedilenFilmler(sonuc.veri);
      setKayitHatasi(null);
    } else {
      setKayitHatasi(sonuc.hataMesaji);
    }

    setKayitlarYukleniyor(false);
  }, []);

  // Uygulama ilk açıldığında AsyncStorage'daki gerçek kayıtları oku
  useEffect(() => {
    kayitlariYenidenYukle();
  }, [kayitlariYenidenYukle]);

  // Hata mesajını kullanıcı kapattığında temizle
  const kayitHatasiniTemizle = useCallback(() => {
    setKayitHatasi(null);
  }, []);

  // Yeni film kaydet (API id alanına göre tekrar kayıt engellenir, yazma hatasında geri alınır)
  const filmKaydet = useCallback(async (film) => {
    const oncekiListe = guncelListeRef.current;
    const { yeniListe, eklendiMi } = listeyeFilmEkle(oncekiListe, film);

    if (!eklendiMi) {
      return false;
    }

    setKayitHatasi(null);

    // Önce ekrandaki listeyi ve sekme rozetini anında güncelle
    guncelListeRef.current = yeniListe;
    setKaydedilenFilmler(yeniListe);

    // Ardından AsyncStorage'a kalıcı olarak yaz; başarısızsa tutarlılık için geri al
    const yazmaSonucu = await kayitliFilmleriYaz(yeniListe);

    if (!yazmaSonucu.basarili) {
      if (bilesenAktifRef.current) {
        guncelListeRef.current = oncekiListe;
        setKaydedilenFilmler(oncekiListe);
        setKayitHatasi(
          'Film kaydedilemedi. Lütfen cihaz depolama alanınızı kontrol edip tekrar deneyin.'
        );
      }
      return false;
    }

    return true;
  }, []);

  // Kaydedilen filmi id alanına göre çıkar (yazma hatasında önceki liste geri yüklenir)
  const filmCikar = useCallback(async (filmId) => {
    const oncekiListe = guncelListeRef.current;
    const { yeniListe, cikarildiMi } = listedenFilmCikar(oncekiListe, filmId);

    if (!cikarildiMi) {
      return false;
    }

    setKayitHatasi(null);

    // Önce ekrandaki listeyi ve sekme rozetini anında güncelle
    guncelListeRef.current = yeniListe;
    setKaydedilenFilmler(yeniListe);

    // Ardından güncel listeyi AsyncStorage'a yaz; başarısızsa geri al
    const yazmaSonucu = await kayitliFilmleriYaz(yeniListe);

    if (!yazmaSonucu.basarili) {
      if (bilesenAktifRef.current) {
        guncelListeRef.current = oncekiListe;
        setKaydedilenFilmler(oncekiListe);
        setKayitHatasi(
          'Film kaydedilenlerden çıkarılamadı. Lütfen tekrar deneyin.'
        );
      }
      return false;
    }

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
        const cikarildi = await filmCikar(film.id);
        return !cikarildi;
      }

      return await filmKaydet(film);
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

// Ekran ve navigasyon bileşenlerinden kayıt verilerine kolay erişim hook'u
export const useKayitlar = () => {
  const baglam = useContext(KayitBaglami);

  if (!baglam) {
    throw new Error('useKayitlar yalnızca KayitSaglayici içinde kullanılabilir.');
  }

  return baglam;
};
