// Gerekli React hook'ları ve React Native bileşenleri
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Proje içi bağlam, bileşenler, sabitler, servisler ve yardımcılar
import { useKayitlar } from '../baglam/KayitBaglami';
import AramaKutusu from '../bilesenler/AramaKutusu';
import FilmKarti from '../bilesenler/FilmKarti';
import { tema } from '../sabitler/tema';
import {
  filmleriGetir,
  VARSAYILAN_AG_HATASI,
} from '../servisler/ghibliServisi';
import {
  BASLANGIC_YILI,
  filmleriAdaGoreAra,
  ikiBinBirVeSonrasiFilmleriFiltrele,
} from '../yardimcilar/filmFiltrele';

// 2001 ve Sonrası Studio Ghibli Filmlerini Listeleyen ve Arayan Ana Ekran
export default function FilmListesiEkrani({ navigation }) {
  // 1. DURUM (STATE) YÖNETİMİ
  // State içerisinde yalnızca 2001 ve sonrası filtrelenmiş filmler tutulur
  const [filmler, setFilmler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [aramaMetni, setAramaMetni] = useState('');

  // Kayıtlı filmleri küçük yer imi göstergesiyle işaretleyebilmek için bağlam
  const { filmKayitliMiKontrol } = useKayitlar();

  // Bileşen kapatıldıktan sonra geç dönen isteklerin state güncellemesini önler
  const bilesenAktifRef = useRef(true);

  useEffect(() => {
    bilesenAktifRef.current = true;
    return () => {
      bilesenAktifRef.current = false;
    };
  }, []);

  // 2. API'DEN VERİ ÇEKME VE 2001+ FİLTRELEME
  const filmleriYukle = useCallback(async () => {
    setYukleniyor(true);
    setHata(null);

    try {
      const gelenTumFilmler = await filmleriGetir();

      // Varyant K23-b: Yalnızca 2001 ve sonrasında yayımlanan filmleri ayıkla
      const guncelFilmler = ikiBinBirVeSonrasiFilmleriFiltrele(gelenTumFilmler);

      if (bilesenAktifRef.current) {
        // Eski filmler (2001 öncesi) state'e hiç girmez
        setFilmler(guncelFilmler);
      }
    } catch (yakalananHata) {
      console.log('Film yükleme hatası:', yakalananHata);
      if (bilesenAktifRef.current) {
        setHata(yakalananHata?.message || VARSAYILAN_AG_HATASI);
      }
    } finally {
      if (bilesenAktifRef.current) {
        setYukleniyor(false);
      }
    }
  }, []);

  // Ekran ilk açıldığında yalnızca 1 kez API'den verileri çek
  useEffect(() => {
    filmleriYukle();
  }, [filmleriYukle]);

  // 3. ARAMA FİLTRELEMESİ (2001+ filtrelenmiş liste üzerinde çalışır)
  const gosterilecekFilmler = filmleriAdaGoreAra(filmler, aramaMetni);
  const aramaYapiliyorMu = aramaMetni.trim().length > 0;

  // Arama kutusunu temizleme fonksiyonu
  const aramayiTemizle = () => {
    setAramaMetni('');
  };

  // Seçilen filmi route.params ile detay ekranına aktar
  const filmDetayiniAc = (secilenFilm) => {
    navigation.navigate('FilmDetay', { film: secilenFilm });
  };

  // FlatList boş olduğunda gösterilecek bileşen
  const bosListeBileseni = () => (
    <View style={stiller.bosDurumKutusu}>
      <View style={stiller.bosIkonKutusu}>
        <FontAwesome5 name="search" style={stiller.bosIkon} />
      </View>
      <Text style={stiller.bosBaslik}>Sonuç bulunamadı</Text>
      <Text style={stiller.bosAciklama}>
        {aramaYapiliyorMu
          ? `"${aramaMetni.trim()}" aramasıyla eşleşen ${BASLANGIC_YILI} ve sonrası bir film bulunamadı.`
          : `Gösterilecek ${BASLANGIC_YILI} ve sonrası film bulunamadı.`}
      </Text>
      {aramaYapiliyorMu ? (
        <Pressable
          style={({ pressed }) => [
            stiller.birincilButon,
            pressed && stiller.butonBasili,
          ]}
          onPress={aramayiTemizle}
        >
          <Text style={stiller.birincilButonMetni}>Aramayı Temizle</Text>
        </Pressable>
      ) : (
        <Pressable
          style={({ pressed }) => [
            stiller.birincilButon,
            pressed && stiller.butonBasili,
          ]}
          onPress={filmleriYukle}
        >
          <Text style={stiller.birincilButonMetni}>Tekrar Dene</Text>
        </Pressable>
      )}
    </View>
  );

  // 4. EKRAN ARAYÜZÜ
  return (
    <SafeAreaView style={stiller.kapsayici} edges={['top', 'left', 'right']}>
      {/* Sabit Üst Başlık ve Arama Bölümü */}
      <View style={stiller.ustBolum}>
        <View style={stiller.rozetSatiri}>
          <View style={stiller.rozet}>
            <Text style={stiller.rozetMetni}>
              BSM447 · K23-b ({BASLANGIC_YILI}+)
            </Text>
          </View>

          {!yukleniyor && !hata && (
            <Text style={stiller.sayacMetni}>
              {aramaYapiliyorMu
                ? `${gosterilecekFilmler.length} / ${filmler.length} film`
                : `${filmler.length} film`}
            </Text>
          )}
        </View>

        <Text style={stiller.baslik}>Ghibli Arşivi</Text>
        <Text style={stiller.altBaslik}>
          {BASLANGIC_YILI} ve sonrasında yayımlanan Studio Ghibli filmleri
        </Text>

        {/* Arama Kutusu (FlatList dışında tutulur ki yazarken klavye kapanmasın) */}
        <View style={stiller.aramaAlani}>
          <AramaKutusu
            deger={aramaMetni}
            degistiginde={setAramaMetni}
            temizle={aramayiTemizle}
            yerTutucuMetin="Film adına göre ara (örn. Spirited, Ponyo)..."
          />
        </View>
      </View>

      {/* İçerik Alanı: Yükleniyor / Hata / Film Listesi */}
      {yukleniyor ? (
        <View style={stiller.merkezDurum}>
          <ActivityIndicator size="large" color={tema.renkler.birincil} />
          <Text style={stiller.durumMetni}>Filmler yükleniyor...</Text>
        </View>
      ) : hata ? (
        <View style={stiller.merkezDurum}>
          <View style={stiller.hataKutusu}>
            <FontAwesome5 name="exclamation-circle" style={stiller.hataIkon} />
            <Text style={stiller.hataMetni}>{hata}</Text>
            <Pressable
              style={({ pressed }) => [
                stiller.hataButon,
                pressed && stiller.butonBasili,
              ]}
              onPress={filmleriYukle}
            >
              <Text style={stiller.birincilButonMetni}>Tekrar Dene</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={gosterilecekFilmler}
          keyExtractor={(film) => String(film.id)}
          renderItem={({ item }) => (
            <FilmKarti
              film={item}
              kayitliMi={filmKayitliMiKontrol(item.id)}
              dokunuldugunda={() => filmDetayiniAc(item)}
            />
          )}
          ListEmptyComponent={bosListeBileseni}
          contentContainerStyle={[
            stiller.listeIcerigi,
            gosterilecekFilmler.length === 0 && stiller.bosListeIcerigi,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: tema.renkler.arkaPlan,
  },
  ustBolum: {
    paddingHorizontal: tema.bosluk.orta,
    paddingTop: tema.bosluk.ortaKucuk,
    paddingBottom: tema.bosluk.orta,
    backgroundColor: tema.renkler.arkaPlan,
    borderBottomWidth: 1,
    borderBottomColor: tema.renkler.sinir,
  },
  rozetSatiri: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  rozet: {
    backgroundColor: tema.renkler.rozetArkaPlani,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: tema.yaricap.tam,
  },
  rozetMetni: {
    color: tema.renkler.birincil,
    fontSize: tema.yaziBoyutu.xKucuk,
    fontWeight: '700',
  },
  sayacMetni: {
    fontSize: tema.yaziBoyutu.kucuk,
    fontWeight: '600',
    color: tema.renkler.acikMetin,
  },
  baslik: {
    fontSize: tema.yaziBoyutu.baslik,
    fontWeight: '800',
    color: tema.renkler.baslikMetni,
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  altBaslik: {
    fontSize: 14,
    color: tema.renkler.altMetin,
    lineHeight: 20,
    marginBottom: 14,
  },
  aramaAlani: {
    marginTop: 2,
  },
  listeIcerigi: {
    paddingHorizontal: tema.bosluk.orta,
    paddingTop: tema.bosluk.orta,
    paddingBottom: tema.bosluk.buyuk,
  },
  bosListeIcerigi: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  merkezDurum: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: tema.bosluk.buyuk,
  },
  durumMetni: {
    marginTop: 12,
    fontSize: tema.yaziBoyutu.normal,
    color: tema.renkler.altMetin,
  },
  hataKutusu: {
    width: '100%',
    padding: tema.bosluk.orta,
    borderRadius: tema.yaricap.buyuk,
    alignItems: 'center',
    backgroundColor: tema.renkler.hataArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.hataSinir,
  },
  hataIkon: {
    fontSize: 28,
    color: tema.renkler.hataMetin,
    marginBottom: 8,
  },
  hataMetni: {
    ...tema.ortakMetin,
    color: tema.renkler.hataMetin,
    fontSize: tema.yaziBoyutu.normal,
    lineHeight: 22,
  },
  hataButon: {
    marginTop: 14,
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: tema.yaricap.kucuk,
    backgroundColor: tema.renkler.hataMetin,
  },
  bosDurumKutusu: {
    alignItems: 'center',
    paddingHorizontal: tema.bosluk.buyuk,
    paddingVertical: tema.bosluk.buyuk,
  },
  bosIkonKutusu: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: tema.renkler.rozetArkaPlani,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  bosIkon: {
    fontSize: 24,
    color: tema.renkler.birincil,
  },
  bosBaslik: {
    fontSize: 18,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
    marginBottom: 6,
    textAlign: 'center',
  },
  bosAciklama: {
    fontSize: 14,
    color: tema.renkler.altMetin,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 18,
  },
  birincilButon: {
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: tema.yaricap.kucuk,
    backgroundColor: tema.renkler.birincil,
  },
  birincilButonMetni: {
    color: tema.renkler.beyaz,
    fontSize: 14,
    fontWeight: '700',
  },
  butonBasili: {
    opacity: 0.85,
  },
});
