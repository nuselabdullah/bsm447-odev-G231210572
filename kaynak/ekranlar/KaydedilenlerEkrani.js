// Gerekli React Native bileşenleri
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

// Proje içi bağlam, film kartı ve tema sabitleri
import { useKayitlar } from '../baglam/KayitBaglami';
import FilmKarti from '../bilesenler/FilmKarti';
import { tema } from '../sabitler/tema';

// AsyncStorage'da saklanan kaydedilmiş filmleri gösteren sekme ekranı
export default function KaydedilenlerEkrani({ navigation }) {
  const {
    kaydedilenFilmler,
    kaydedilenSayisi,
    kayitlarYukleniyor,
    kayitHatasi,
    kayitlariYenidenYukle,
    kayitHatasiniTemizle,
    filmCikar,
  } = useKayitlar();

  // Kaydedilmiş bir filme dokunulunca detay ekranına git
  const filmDetayiniAc = (secilenFilm) => {
    navigation.navigate('FilmDetay', { film: secilenFilm });
  };

  // Kaydedilen hiç film yoksa gösterilecek boş durum ekranı
  const bosKayitBileseni = () => (
    <View style={stiller.bosDurumKutusu}>
      <View style={stiller.bosIkonKutusu}>
        <FontAwesome5 name="bookmark" style={stiller.bosIkon} />
      </View>
      <Text style={stiller.bosBaslik}>Henüz kaydedilen film yok</Text>
      <Text style={stiller.bosAciklama}>
        Beğendiğin filmlerin detay ekranındaki Kaydet butonuna dokunarak kendi
        Ghibli arşivini oluşturabilirsin.
      </Text>
      <Pressable
        style={({ pressed }) => [
          stiller.kesfetButonu,
          pressed && stiller.butonBasili,
        ]}
        onPress={() => navigation.navigate('FilmListesi')}
      >
        <FontAwesome5 name="film" style={stiller.kesfetIkon} />
        <Text style={stiller.kesfetMetni}>Filmleri Keşfet</Text>
      </Pressable>
    </View>
  );

  // Okuma hatası oluştuğunda ve liste boşsa tam ekran hata + Tekrar Dene göster
  const okumaHatasiEkraniGoster =
    Boolean(kayitHatasi) && kaydedilenFilmler.length === 0;

  return (
    <SafeAreaView style={stiller.kapsayici} edges={['top', 'left', 'right']}>
      {/* Sabit Üst Başlık (FilmListesiEkrani ile aynı tasarım dili) */}
      <View style={stiller.ustBolum}>
        <View style={stiller.rozetSatiri}>
          <View style={stiller.rozet}>
            <Text style={stiller.rozetMetni}>BSM447 · Koleksiyon</Text>
          </View>

          {!kayitlarYukleniyor && !okumaHatasiEkraniGoster && (
            <Text style={stiller.sayacMetni}>{kaydedilenSayisi} kayıtlı film</Text>
          )}
        </View>

        <Text style={stiller.baslik}>Kaydedilenler</Text>
        <Text style={stiller.altBaslik}>
          Cihazında kalıcı olarak saklanan Studio Ghibli filmlerin
        </Text>
      </View>

      {/* Liste doluyken oluşan depolama yazma/silme hatası uyarı bandı */}
      {Boolean(kayitHatasi) && !okumaHatasiEkraniGoster && (
        <View style={stiller.uyariBandi}>
          <FontAwesome5 name="exclamation-triangle" style={stiller.uyariIkon} />
          <Text style={stiller.uyariMetni}>{kayitHatasi}</Text>
          <Pressable
            onPress={kayitHatasiniTemizle}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Uyarıyı kapat"
          >
            <FontAwesome5 name="times" style={stiller.uyariKapat} />
          </Pressable>
        </View>
      )}

      {/* Yükleniyor / Depolama Okuma Hatası / Kayıt Listesi */}
      {kayitlarYukleniyor ? (
        <View style={stiller.merkezDurum}>
          <ActivityIndicator size="large" color={tema.renkler.birincil} />
          <Text style={stiller.durumMetni}>Kayıtlar okunuyor...</Text>
        </View>
      ) : okumaHatasiEkraniGoster ? (
        <View style={stiller.merkezDurum}>
          <View style={stiller.hataKutusu}>
            <FontAwesome5 name="exclamation-circle" style={stiller.hataIkon} />
            <Text style={stiller.hataMetni}>{kayitHatasi}</Text>
            <Pressable
              style={({ pressed }) => [
                stiller.tekrarDeneButon,
                pressed && stiller.butonBasili,
              ]}
              onPress={kayitlariYenidenYukle}
            >
              <Text style={stiller.tekrarDeneMetni}>Tekrar Dene</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={kaydedilenFilmler}
          keyExtractor={(film) => String(film.id)}
          renderItem={({ item }) => (
            <FilmKarti
              film={item}
              kayitliMi
              dokunuldugunda={() => filmDetayiniAc(item)}
              cikarildiginda={() => filmCikar(item.id)}
            />
          )}
          ListEmptyComponent={bosKayitBileseni}
          contentContainerStyle={[
            stiller.listeIcerigi,
            kaydedilenFilmler.length === 0 && stiller.bosListeIcerigi,
          ]}
          showsVerticalScrollIndicator={false}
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
  },
  uyariBandi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: tema.bosluk.orta,
    marginTop: tema.bosluk.ortaKucuk,
    backgroundColor: tema.renkler.hataArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.hataSinir,
    borderRadius: tema.yaricap.kucuk,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  uyariIkon: {
    fontSize: 15,
    color: tema.renkler.hataMetin,
  },
  uyariMetni: {
    flex: 1,
    fontSize: tema.yaziBoyutu.kucuk,
    color: tema.renkler.hataMetin,
    lineHeight: 19,
  },
  uyariKapat: {
    fontSize: 14,
    color: tema.renkler.hataMetin,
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
  tekrarDeneButon: {
    marginTop: 14,
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: tema.yaricap.kucuk,
    backgroundColor: tema.renkler.hataMetin,
  },
  tekrarDeneMetni: {
    color: tema.renkler.beyaz,
    fontSize: 14,
    fontWeight: '700',
  },
  bosDurumKutusu: {
    alignItems: 'center',
    paddingHorizontal: tema.bosluk.buyuk,
    paddingVertical: tema.bosluk.buyuk,
  },
  bosIkonKutusu: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: tema.renkler.rozetArkaPlani,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  bosIkon: {
    fontSize: 28,
    color: tema.renkler.birincil,
  },
  bosBaslik: {
    fontSize: 18,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
    marginBottom: 8,
    textAlign: 'center',
  },
  bosAciklama: {
    fontSize: 14,
    color: tema.renkler.altMetin,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 20,
  },
  kesfetButonu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: tema.yaricap.kucuk,
    backgroundColor: tema.renkler.birincil,
  },
  kesfetIkon: {
    fontSize: 14,
    color: tema.renkler.beyaz,
  },
  kesfetMetni: {
    fontSize: 14,
    fontWeight: '700',
    color: tema.renkler.beyaz,
  },
  butonBasili: {
    opacity: 0.85,
  },
});
