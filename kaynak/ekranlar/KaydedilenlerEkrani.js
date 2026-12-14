import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';

import { useKayitlar } from '../baglam/KayitBaglami';
import { useTema } from '../baglam/TemaBaglami';
import FilmKarti from '../bilesenler/FilmKarti';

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

  const { koyuMod, aktifTema, temaDegistir } = useTema();
  const { renkler } = aktifTema;

  const filmDetayiniAc = (film) => {
    navigation.navigate('FilmDetay', { film });
  };

  // Silerken "Emin misiniz?" onayı (Vazgeç'te kayıt korunur)
  const silmeOnayiIste = (film) => {
    Alert.alert(
      'Filmi Çıkar',
      `"${film.title}" filmini kaydedilenlerden çıkarmak istediğinize emin misiniz?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => filmCikar(film.id),
        },
      ]
    );
  };

  const bosEkran = () => (
    <View style={stiller.bosKutu}>
      <View
        style={[
          stiller.bosIkonKutusu,
          { backgroundColor: renkler.rozetArkaPlani },
        ]}
      >
        <FontAwesome5
          name="bookmark"
          style={[stiller.bosIkon, { color: renkler.birincil }]}
        />
      </View>
      <Text style={[stiller.bosBaslik, { color: renkler.baslikMetni }]}>
        Henüz kaydedilen film yok
      </Text>
      <Text style={[stiller.bosYazi, { color: renkler.altMetin }]}>
        Film detay ekranındaki Kaydet butonuna basarak filmleri buraya
        ekleyebilirsiniz.
      </Text>
      <Pressable
        style={[stiller.kesfetButon, { backgroundColor: renkler.birincil }]}
        onPress={() => navigation.navigate('FilmListesi')}
      >
        <FontAwesome5
          name="film"
          style={[stiller.kesfetIkon, { color: renkler.beyaz }]}
        />
        <Text style={[stiller.kesfetYazi, { color: renkler.beyaz }]}>
          Filmleri Keşfet
        </Text>
      </Pressable>
    </View>
  );

  const okumaHatasiVar = Boolean(kayitHatasi) && kaydedilenFilmler.length === 0;

  return (
    <SafeAreaView
      style={[stiller.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      edges={['top', 'left', 'right']}
    >
      <View
        style={[
          stiller.ustBolum,
          {
            backgroundColor: renkler.arkaPlan,
            borderBottomColor: renkler.sinir,
          },
        ]}
      >
        <View style={stiller.ustSatir}>
          <View
            style={[stiller.rozet, { backgroundColor: renkler.rozetArkaPlani }]}
          >
            <Text style={[stiller.rozetYazi, { color: renkler.birincil }]}>
              Koleksiyonum
            </Text>
          </View>

          <View style={stiller.sagUstGrup}>
            {!kayitlarYukleniyor && !okumaHatasiVar && (
              <Text style={[stiller.sayac, { color: renkler.acikMetin }]}>
                {kaydedilenSayisi} kayıt
              </Text>
            )}

            <View style={stiller.temaAlani}>
              <FontAwesome5
                name={koyuMod ? 'moon' : 'sun'}
                style={[stiller.temaIkon, { color: renkler.birincil }]}
                solid
              />
              <Switch
                value={koyuMod}
                onValueChange={temaDegistir}
                trackColor={{
                  false: renkler.sinir,
                  true: renkler.birincilKoyu,
                }}
                thumbColor={koyuMod ? renkler.birincil : renkler.kart}
              />
            </View>
          </View>
        </View>

        <Text style={[stiller.baslik, { color: renkler.baslikMetni }]}>
          Kaydedilenler
        </Text>
        <Text style={[stiller.altBaslik, { color: renkler.altMetin }]}>
          Cihazda saklanan Studio Ghibli filmleri
        </Text>
      </View>

      {Boolean(kayitHatasi) && !okumaHatasiVar && (
        <View
          style={[
            stiller.uyariBandi,
            {
              backgroundColor: renkler.hataArkaPlan,
              borderColor: renkler.hataSinir,
            },
          ]}
        >
          <FontAwesome5
            name="exclamation-triangle"
            style={[stiller.uyariIkon, { color: renkler.hataMetin }]}
          />
          <Text style={[stiller.uyariYazi, { color: renkler.hataMetin }]}>
            {kayitHatasi}
          </Text>
          <Pressable onPress={kayitHatasiniTemizle}>
            <FontAwesome5
              name="times"
              style={[stiller.uyariIkon, { color: renkler.hataMetin }]}
            />
          </Pressable>
        </View>
      )}

      {kayitlarYukleniyor ? (
        <View style={stiller.merkez}>
          <ActivityIndicator size="large" color={renkler.birincil} />
          <Text style={[stiller.yukleniyorYazi, { color: renkler.altMetin }]}>
            Kayıtlar okunuyor...
          </Text>
        </View>
      ) : okumaHatasiVar ? (
        <View style={stiller.merkez}>
          <View
            style={[
              stiller.hataKutusu,
              {
                backgroundColor: renkler.hataArkaPlan,
                borderColor: renkler.hataSinir,
              },
            ]}
          >
            <FontAwesome5
              name="exclamation-circle"
              style={[stiller.hataIkon, { color: renkler.hataMetin }]}
            />
            <Text style={[stiller.hataYazi, { color: renkler.hataMetin }]}>
              {kayitHatasi}
            </Text>
            <Pressable
              style={[stiller.hataButon, { backgroundColor: renkler.hataMetin }]}
              onPress={kayitlariYenidenYukle}
            >
              <Text style={[stiller.kesfetYazi, { color: renkler.beyaz }]}>
                Tekrar Dene
              </Text>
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
              cikarildiginda={() => silmeOnayiIste(item)}
            />
          )}
          ListEmptyComponent={bosEkran}
          contentContainerStyle={[
            stiller.listeIcerik,
            kaydedilenFilmler.length === 0 && stiller.bosListeIcerik,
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
  },
  ustBolum: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  ustSatir: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  sagUstGrup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  temaAlani: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  temaIkon: {
    fontSize: 14,
  },
  rozet: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  rozetYazi: {
    fontSize: 12,
    fontWeight: '700',
  },
  sayac: {
    fontSize: 13,
    fontWeight: '600',
  },
  baslik: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  altBaslik: {
    fontSize: 14,
  },
  uyariBandi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  uyariIkon: {
    fontSize: 14,
  },
  uyariYazi: {
    flex: 1,
    fontSize: 13,
  },
  listeIcerik: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  bosListeIcerik: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  merkez: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  yukleniyorYazi: {
    marginTop: 12,
    fontSize: 15,
  },
  hataKutusu: {
    width: '100%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  hataIkon: {
    fontSize: 28,
    marginBottom: 8,
  },
  hataYazi: {
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
  hataButon: {
    marginTop: 14,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  bosKutu: {
    alignItems: 'center',
    padding: 24,
  },
  bosIkonKutusu: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  bosIkon: {
    fontSize: 28,
  },
  bosBaslik: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  bosYazi: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  kesfetButon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  kesfetIkon: {
    fontSize: 14,
  },
  kesfetYazi: {
    fontSize: 14,
    fontWeight: '700',
  },
});
