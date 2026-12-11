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

  // Anlık liste referansı, ilk yükleme sözü ve sıralı yazma kuyruğu (yarış durumunu önler)
  const guncelListeRef = useRef([]);
  const bilesenAktifRef = useRef(true);
  const ilkYuklemeSozuRef = useRef(null);
  const yazmaKuyruguRef = useRef(Promise.resolve());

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

    const okumaSozu = kayitliFilmleriOku();
    ilkYuklemeSozuRef.current = okumaSozu;
    const sonuc = await okumaSozu;

    if (!bilesenAktifRef.current) {
      return sonuc;
    }

    if (sonuc.basarili) {
      guncelListeRef.current = sonuc.veri;
      setKaydedilenFilmler(sonuc.veri);
      setKayitHatasi(null);
    } else {
      setKayitHatasi(sonuc.hataMesaji);
    }

    setKayitlarYukleniyor(false);
    return sonuc;
  }, []);

  // Uygulama ilk açıldığında AsyncStorage'daki gerçek kayıtları oku
  useEffect(() => {
    kayitlariYenidenYukle();
  }, [kayitlariYenidenYukle]);

  // Hata mesajını kullanıcı kapattığında temizle
  const kayitHatasiniTemizle = useCallback(() => {
    setKayitHatasi(null);
  }, []);

  // Tüm kayıt değişikliklerini sıraya koyarak AsyncStorage ile sekme rozetini %100 senkron tut
  const siraliKayitIslemiCalistir = useCallback(
    (islemFonksiyonu, hataMesaji) => {
      const sonucSozu = yazmaKuyruguRef.current.then(async () => {
        // İlk AsyncStorage okuması bitmediyse eski kayıtları ezmemek için bekle
        if (ilkYuklemeSozuRef.current) {
          await ilkYuklemeSozuRef.current;
        }

        const oncekiListe = guncelListeRef.current;
        const { yeniListe, degistiMi } = islemFonksiyonu(oncekiListe);

        if (!degistiMi) {
          return false;
        }

        if (bilesenAktifRef.current) {
          setKayitHatasi(null);
          // Ekrandaki listeyi ve sekme rozetini anında güncelle
          guncelListeRef.current = yeniListe;
          setKaydedilenFilmler(yeniListe);
        }

        // Ardından AsyncStorage'a kalıcı olarak yaz; başarısızsa tutarlılık için geri al
        const yazmaSonucu = await kayitliFilmleriYaz(yeniListe);

        if (!yazmaSonucu.basarili) {
          if (bilesenAktifRef.current) {
            guncelListeRef.current = oncekiListe;
            setKaydedilenFilmler(oncekiListe);
            setKayitHatasi(hataMesaji);
          }
          return false;
        }

        return true;
      });

      // Kuyruğun bir hata yüzünden kilitlenmesini önle
      yazmaKuyruguRef.current = sonucSozu.catch(() => {});
      return sonucSozu;
    },
    []
  );

  // Yeni film kaydet (API id alanına göre tekrar kayıt engellenir, yazma hatasında geri alınır)
  const filmKaydet = useCallback(
    (film) =>
      siraliKayitIslemiCalistir(
        (oncekiListe) => {
          const { yeniListe, eklendiMi } = listeyeFilmEkle(oncekiListe, film);
          return { yeniListe, degistiMi: eklendiMi };
        },
        'Film kaydedilemedi. Lütfen cihaz depolama alanınızı kontrol edip tekrar deneyin.'
      ),
    [siraliKayitIslemiCalistir]
  );

  // Kaydedilen filmi id alanına göre çıkar (yazma hatasında önceki liste geri yüklenir)
  const filmCikar = useCallback(
    (filmId) =>
      siraliKayitIslemiCalistir(
        (oncekiListe) => {
          const { yeniListe, cikarildiMi } = listedenFilmCikar(
            oncekiListe,
            filmId
          );
          return { yeniListe, degistiMi: cikarildiMi };
        },
        'Film kaydedilenlerden çıkarılamadı. Lütfen tekrar deneyin.'
      ),
    [siraliKayitIslemiCalistir]
  );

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

      if (ilkYuklemeSozuRef.current) {
        await ilkYuklemeSozuRef.current;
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
