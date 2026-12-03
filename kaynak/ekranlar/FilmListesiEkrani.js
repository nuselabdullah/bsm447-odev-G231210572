// Gerekli React hook'ları ve React Native bileşenleri
import { useEffect, useState } from 'react';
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

// Proje içi bileşenler, sabitler, servisler ve yardımcılar
import AramaKutusu from '../bilesenler/AramaKutusu';
import FilmKarti from '../bilesenler/FilmKarti';
import { tema } from '../sabitler/tema';
import { filmleriGetir } from '../servisler/ghibliServisi';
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

  // 2. API'DEN VERİ ÇEKME VE 2001+ FİLTRELEME
  const filmleriYukle = async () => {
    setYukleniyor(true);
    setHata(null);

    try {
      // Tüm filmleri API'den çek
      const gelenTumFilmler = await filmleriGetir();

      // Varyant K23-b: Yalnızca 2001 ve sonrasında yayımlanan filmleri ayıkla
      const guncelFilmler = ikiBinBirVeSonrasiFilmleriFiltrele(gelenTumFilmler);

      // Eski filmler (2001 öncesi) state'e hiç girmez
      setFilmler(guncelFilmler);

      // Filtreleme sonucunu doğrulamak için konsola yazdır
      console.log('--- VARYANT K23-b (2001 VE SONRASI) FİLTRE SONUCU ---');
      console.log('API toplam film sayısı:', gelenTumFilmler.length);
      console.log(
        `${BASLANGIC_YILI} ve sonrası kalan film sayısı:`,
        guncelFilmler.length
      );
      guncelFilmler.forEach((film, sira) => {
        console.log(`${sira + 1}. ${film.title} (${film.release_date})`);
      });
    } catch (yakalananHata) {
      console.log('Film yükleme hatası:', yakalananHata);
      setHata('Filmler yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  };

  // Ekran ilk açıldığında yalnızca 1 kez API'den verileri çek
  useEffect(() => {
    filmleriYukle();
  }, []);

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
          : 'Gösterilecek film bulunamadı.'}
      </Text>
      {aramaYapiliyorMu && (
        <Pressable style={stiller.temizleButon} onPress={aramayiTemizle}>
          <Text style={stiller.temizleButonMetni}>Aramayı Temizle</Text>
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
            <Pressable style={stiller.tekrarButon} onPress={filmleriYukle}>
              <Text style={stiller.tekrarButonMetni}>Tekrar Dene</Text>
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
    paddingTop: tema.bosluk.kucuk,
    paddingBottom: tema.bosluk.orta,
    backgroundColor: tema.renkler.arkaPlan,
    borderBottomWidth: 1,
    borderBottomColor: tema.renkler.sinir,
  },
  rozetSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  rozet: {
    backgroundColor: tema.renkler.rozetArkaPlani,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  rozetMetni: {
    color: tema.renkler.birincil,
    fontSize: 12,
    fontWeight: '700',
  },
  sayacMetni: {
    fontSize: 13,
    fontWeight: '600',
    color: tema.renkler.acikMetin,
  },
  baslik: {
    fontSize: 26,
    fontWeight: '800',
    color: tema.renkler.baslikMetni,
    marginBottom: 4,
  },
  altBaslik: {
    fontSize: 14,
    color: tema.renkler.altMetin,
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
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: tema.renkler.hataArkaPlan,
    borderWidth: 1,
    borderColor: '#fecaca',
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
  tekrarButon: {
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: tema.renkler.hataMetin,
  },
  tekrarButonMetni: {
    color: tema.renkler.beyaz,
    fontWeight: '700',
  },
  bosDurumKutusu: {
    alignItems: 'center',
    paddingHorizontal: tema.bosluk.buyuk,
    paddingVertical: tema.bosluk.buyuk,
  },
  bosIkonKutusu: {
    width: 64,
    height: 64,
    borderRadius: 32,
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
    lineHeight: 20,
    marginBottom: 16,
  },
  temizleButon: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: tema.renkler.birincil,
  },
  temizleButonMetni: {
    color: tema.renkler.beyaz,
    fontSize: 14,
    fontWeight: '700',
  },
});
