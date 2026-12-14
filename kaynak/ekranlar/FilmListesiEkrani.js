import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';

import { useKayitlar } from '../baglam/KayitBaglami';
import { useTema } from '../baglam/TemaBaglami';
import AramaKutusu from '../bilesenler/AramaKutusu';
import FilmKarti from '../bilesenler/FilmKarti';
import {
  aramaGecmisiniOku,
  aramaGecmisiniYaz,
} from '../servisler/aramaGecmisiServisi';
import {
  filmleriGetir,
  VARSAYILAN_AG_HATASI,
} from '../servisler/ghibliServisi';
import {
  aramaGecmisineEkle,
  BASLANGIC_YILI,
  filmleriAdaGoreAra,
  filmleriAdaGoreSirala,
  ikiBinBirVeSonrasiFilmleriFiltrele,
  SAYFA_BOYUTU,
  sayfaliFilmleriAl,
} from '../yardimcilar/filmFiltrele';

export default function FilmListesiEkrani({ navigation }) {
  // 1. DURUM (STATE)
  const [filmler, setFilmler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [hata, setHata] = useState(null);
  const [aramaMetni, setAramaMetni] = useState('');
  const [siralamaYonu, setSiralamaYonu] = useState('AZ');
  const [gorunenSayi, setGorunenSayi] = useState(SAYFA_BOYUTU);
  const [sonAramalar, setSonAramalar] = useState([]);

  const { filmKayitliMiKontrol } = useKayitlar();
  const { koyuMod, aktifTema, temaDegistir } = useTema();
  const { renkler } = aktifTema;

  // 2. VERİYİ ÇEK VE 2001+ FİLTRELE
  const filmleriYukle = async (yenilemeModu = false) => {
    if (yenilemeModu) {
      setYenileniyor(true);
    } else {
      setYukleniyor(true);
    }
    setHata(null);

    try {
      const tumFilmler = await filmleriGetir();
      const guncelFilmler = ikiBinBirVeSonrasiFilmleriFiltrele(tumFilmler);
      setFilmler(guncelFilmler);
      setGorunenSayi(SAYFA_BOYUTU);
    } catch (hata) {
      console.log('Film yükleme hatası:', hata);
      setHata(hata?.message || VARSAYILAN_AG_HATASI);
    } finally {
      if (yenilemeModu) {
        setYenileniyor(false);
      } else {
        setYukleniyor(false);
      }
    }
  };

  useEffect(() => {
    filmleriYukle(false);

    // Son 5 aramayı AsyncStorage'dan yükle
    aramaGecmisiniOku().then((kayitliAramalar) => {
      setSonAramalar(kayitliAramalar);
    });
  }, []);

  // Arama veya sıralama değişince 10'ar 10'ar gösterme sayacını sıfırla
  useEffect(() => {
    setGorunenSayi(SAYFA_BOYUTU);
  }, [aramaMetni, siralamaYonu]);

  // Son 5 aramaya yeni sorgu ekle ve AsyncStorage'da kalıcı sakla
  const aramaGecmisiniKaydet = (metin) => {
    const temiz = String(metin || '').trim();
    if (!temiz) {
      return;
    }

    setSonAramalar((oncekiGecmis) => {
      const guncelGecmis = aramaGecmisineEkle(oncekiGecmis, temiz);
      aramaGecmisiniYaz(guncelGecmis);
      return guncelGecmis;
    });
  };

  // Kullanıcı arama yazıp kısa süre durduğunda (800 ms) son 5 aramaya otomatik kaydet
  useEffect(() => {
    const temiz = aramaMetni.trim();
    if (temiz.length < 2) {
      return;
    }

    const zamanlayici = setTimeout(() => {
      aramaGecmisiniKaydet(temiz);
    }, 800);

    return () => clearTimeout(zamanlayici);
  }, [aramaMetni]);

  const cipeBasildi = (secilenArama) => {
    setAramaMetni(secilenArama);
    aramaGecmisiniKaydet(secilenArama);
  };

  // Arama -> Sıralama -> 10'ar 10'ar sayfalama (asıl filmler dizisi değişmez)
  const arananFilmler = filmleriAdaGoreAra(filmler, aramaMetni);
  const siraliFilmler = filmleriAdaGoreSirala(arananFilmler, siralamaYonu);
  const gorunenFilmler = sayfaliFilmleriAl(siraliFilmler, gorunenSayi);
  const dahaFazlaVar = gorunenFilmler.length < siraliFilmler.length;
  const kalanSayi = siraliFilmler.length - gorunenFilmler.length;
  const aramaAktif = aramaMetni.trim().length > 0;

  const siralamaDegistir = () => {
    setSiralamaYonu((onceki) => (onceki === 'AZ' ? 'ZA' : 'AZ'));
  };

  const dahaFazlaYukle = () => {
    if (!dahaFazlaVar) {
      return;
    }
    setGorunenSayi((onceki) => onceki + SAYFA_BOYUTU);
  };

  const filmDetayiniAc = (film) => {
    if (aramaAktif) {
      aramaGecmisiniKaydet(aramaMetni);
    }
    navigation.navigate('FilmDetay', { film });
  };

  const bosListe = () => (
    <View style={stiller.bosKutu}>
      <View
        style={[
          stiller.bosIkonKutusu,
          { backgroundColor: renkler.rozetArkaPlani },
        ]}
      >
        <FontAwesome5
          name="search"
          style={[stiller.bosIkon, { color: renkler.birincil }]}
        />
      </View>
      <Text style={[stiller.bosBaslik, { color: renkler.baslikMetni }]}>
        Sonuç bulunamadı
      </Text>
      <Text style={[stiller.bosYazi, { color: renkler.altMetin }]}>
        {aramaAktif
          ? `"${aramaMetni.trim()}" ile eşleşen film bulunamadı.`
          : 'Gösterilecek film bulunamadı.'}
      </Text>
      <Pressable
        style={[stiller.buton, { backgroundColor: renkler.birincil }]}
        onPress={aramaAktif ? () => setAramaMetni('') : () => filmleriYukle(false)}
      >
        <Text style={[stiller.butonYazi, { color: renkler.beyaz }]}>
          {aramaAktif ? 'Aramayı Temizle' : 'Tekrar Dene'}
        </Text>
      </Pressable>
    </View>
  );

  const listeAltBileseni = () => {
    if (!dahaFazlaVar) {
      return null;
    }

    return (
      <Pressable
        style={[
          stiller.dahaFazlaButon,
          {
            backgroundColor: renkler.kart,
            borderColor: renkler.birincil,
          },
        ]}
        onPress={dahaFazlaYukle}
      >
        <FontAwesome5
          name="plus-circle"
          style={[stiller.dahaFazlaIkon, { color: renkler.birincil }]}
        />
        <Text style={[stiller.dahaFazlaYazi, { color: renkler.birincil }]}>
          Daha fazla ({kalanSayi} film daha)
        </Text>
      </Pressable>
    );
  };

  // 3. EKRAN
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
              {BASLANGIC_YILI} ve Sonrası
            </Text>
          </View>

          {/* Karanlık / Aydınlık Tema Anahtarı */}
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

        <Text style={[stiller.baslik, { color: renkler.baslikMetni }]}>
          Ghibli Arşivi
        </Text>

        {/* Arama Kutusu */}
        <AramaKutusu
          deger={aramaMetni}
          degistiginde={setAramaMetni}
          temizle={() => setAramaMetni('')}
          gonderildiginde={() => aramaGecmisiniKaydet(aramaMetni)}
          odakKaybedildiginde={() => aramaGecmisiniKaydet(aramaMetni)}
          yerTutucuMetin="Film adına göre ara..."
        />

        {/* Son 5 Arama Çipleri */}
        {sonAramalar.length > 0 && (
          <View style={stiller.sonAramalarKutusu}>
            <Text style={[stiller.sonAramalarBaslik, { color: renkler.acikMetin }]}>
              Son aramalar
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={stiller.cipSatiri}
            >
              {sonAramalar.map((terim) => (
                <Pressable
                  key={terim}
                  style={[
                    stiller.aramaCipi,
                    {
                      backgroundColor: renkler.kart,
                      borderColor: renkler.sinir,
                    },
                  ]}
                  onPress={() => cipeBasildi(terim)}
                >
                  <FontAwesome5
                    name="history"
                    style={[stiller.cipIkon, { color: renkler.birincil }]}
                  />
                  <Text
                    style={[stiller.cipYazi, { color: renkler.baslikMetni }]}
                    numberOfLines={1}
                  >
                    {terim}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Kayıt Sayısı + A→Z / Z→A Sıralama Çubuğu */}
        {!yukleniyor && !hata && (
          <View style={stiller.aracCubugu}>
            <Text style={[stiller.sayac, { color: renkler.acikMetin }]}>
              {siraliFilmler.length} kayıt
            </Text>

            <Pressable
              style={[
                stiller.siralaButon,
                {
                  backgroundColor: renkler.kart,
                  borderColor: renkler.sinir,
                },
              ]}
              onPress={siralamaDegistir}
            >
              <FontAwesome5
                name={
                  siralamaYonu === 'AZ'
                    ? 'sort-alpha-down'
                    : 'sort-alpha-down-alt'
                }
                style={[stiller.siralaIkon, { color: renkler.birincil }]}
              />
              <Text style={[stiller.siralaYazi, { color: renkler.baslikMetni }]}>
                {siralamaYonu === 'AZ' ? 'A → Z' : 'Z → A'}
              </Text>
            </Pressable>
          </View>
        )}
      </View>

      {yukleniyor ? (
        <View style={stiller.merkez}>
          <ActivityIndicator size="large" color={renkler.birincil} />
          <Text style={[stiller.yukleniyorYazi, { color: renkler.altMetin }]}>
            Filmler yükleniyor...
          </Text>
        </View>
      ) : hata ? (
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
              {hata}
            </Text>
            <Pressable
              style={[stiller.hataButon, { backgroundColor: renkler.hataMetin }]}
              onPress={() => filmleriYukle(false)}
            >
              <Text style={[stiller.butonYazi, { color: renkler.beyaz }]}>
                Tekrar Dene
              </Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={gorunenFilmler}
          keyExtractor={(film) => String(film.id)}
          renderItem={({ item }) => (
            <FilmKarti
              film={item}
              kayitliMi={filmKayitliMiKontrol(item.id)}
              dokunuldugunda={() => filmDetayiniAc(item)}
            />
          )}
          refreshing={yenileniyor}
          onRefresh={() => filmleriYukle(true)}
          ListEmptyComponent={bosListe}
          ListFooterComponent={listeAltBileseni}
          contentContainerStyle={[
            stiller.listeIcerik,
            gorunenFilmler.length === 0 && stiller.bosListeIcerik,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </SafeAreaView>
  );
}

// 4. STİLLER
const stiller = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  ustBolum: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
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
  rozet: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  rozetYazi: {
    fontSize: 12,
    fontWeight: '700',
  },
  temaAlani: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  temaIkon: {
    fontSize: 14,
  },
  baslik: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 10,
  },
  sonAramalarKutusu: {
    marginTop: 10,
  },
  sonAramalarBaslik: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 6,
  },
  cipSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aramaCipi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    maxWidth: 150,
  },
  cipIkon: {
    fontSize: 11,
  },
  cipYazi: {
    fontSize: 12,
    fontWeight: '600',
  },
  aracCubugu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 8,
  },
  sayac: {
    fontSize: 13,
    fontWeight: '600',
  },
  siralaButon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  siralaIkon: {
    fontSize: 13,
  },
  siralaYazi: {
    fontSize: 13,
    fontWeight: '700',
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
  dahaFazlaButon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1.5,
    marginTop: 4,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  dahaFazlaIkon: {
    fontSize: 15,
  },
  dahaFazlaYazi: {
    fontSize: 14,
    fontWeight: '700',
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
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  bosIkon: {
    fontSize: 24,
  },
  bosBaslik: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  bosYazi: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 18,
  },
  buton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  butonYazi: {
    fontSize: 14,
    fontWeight: '700',
  },
});
