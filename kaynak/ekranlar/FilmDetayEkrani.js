import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';

import { useKayitlar } from '../baglam/KayitBaglami';
import { useTema } from '../baglam/TemaBaglami';
import {
  paylasimMetniOlustur,
  sureyiSaatDakikaFormatinaDonustur,
  yuksekPuanRozetiGosterilmeliMi,
} from '../yardimcilar/sureDonustur';

export default function FilmDetayEkrani({ route, navigation }) {
  const film = route.params?.film;
  const { width: ekranGenisligi } = useWindowDimensions();
  const afisGenisligi = Math.min(200, Math.max(150, ekranGenisligi * 0.48));
  const afisYuksekligi = Math.round(afisGenisligi * 1.45);

  const { aktifTema } = useTema();
  const { renkler } = aktifTema;

  const {
    filmKayitliMiKontrol,
    filmKaydet,
    filmCikar,
    kayitHatasi,
    kayitHatasiniTemizle,
  } = useKayitlar();

  const [gorselHatali, setGorselHatali] = useState(false);

  useEffect(() => {
    setGorselHatali(false);
    kayitHatasiniTemizle();
  }, [film?.id, film?.image]);

  if (!film) {
    return (
      <SafeAreaView
        style={[stiller.hataEkran, { backgroundColor: renkler.arkaPlan }]}
      >
        <FontAwesome5
          name="exclamation-circle"
          style={[stiller.hataIkon, { color: renkler.hataMetin }]}
        />
        <Text style={[stiller.hataBaslik, { color: renkler.baslikMetni }]}>
          Film bilgisi bulunamadı
        </Text>
        <Pressable
          style={[stiller.geriButon, { backgroundColor: renkler.birincil }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={[stiller.geriYazi, { color: renkler.beyaz }]}>
            Listeye Dön
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const sureMetni = sureyiSaatDakikaFormatinaDonustur(film.running_time);
  const yesilRozet = yuksekPuanRozetiGosterilmeliMi(film.rt_score);
  const kayitliMi = filmKayitliMiKontrol(film.id);
  const gorselVar =
    typeof film.image === 'string' &&
    film.image.trim().length > 0 &&
    !gorselHatali;

  // Kaydet veya onay alarak çıkar
  const kaydetVeyaCikar = () => {
    if (kayitliMi) {
      Alert.alert(
        'Kaydedilenlerden Çıkar',
        `"${film.title}" filmini kaydedilenlerden çıkarmak istediğinize emin misiniz?`,
        [
          { text: 'Vazgeç', style: 'cancel' },
          {
            text: 'Çıkar',
            style: 'destructive',
            onPress: () => filmCikar(film.id),
          },
        ]
      );
      return;
    }

    filmKaydet(film);
  };

  // Filmi paylaş (React Native Share API)
  const filmiPaylas = async () => {
    try {
      await Share.share({
        title: film.title,
        message: paylasimMetniOlustur(film),
      });
    } catch (hata) {
      Alert.alert('Paylaşım Hatası', 'Film paylaşılırken bir sorun oluştu.');
    }
  };

  return (
    <SafeAreaView
      style={[stiller.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      edges={['bottom', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={stiller.icerik}
        showsVerticalScrollIndicator={false}
      >
        {/* Afiş ve Başlık */}
        <View
          style={[
            stiller.ustKart,
            { backgroundColor: renkler.kart, borderColor: renkler.sinir },
          ]}
        >
          <View
            style={[
              stiller.afisKutusu,
              {
                width: afisGenisligi,
                height: afisYuksekligi,
                backgroundColor: renkler.yerTutucu,
                borderColor: renkler.sinir,
              },
            ]}
          >
            {gorselVar ? (
              <Image
                source={{ uri: film.image }}
                style={stiller.afis}
                resizeMode="cover"
                onError={() => setGorselHatali(true)}
              />
            ) : (
              <View style={stiller.yerTutucu}>
                <FontAwesome5
                  name="film"
                  style={[
                    stiller.yerTutucuIkon,
                    { color: renkler.yerTutucuIkon },
                  ]}
                />
                <Text
                  style={[stiller.yerTutucuYazi, { color: renkler.acikMetin }]}
                >
                  Afiş Yüklenemedi
                </Text>
              </View>
            )}
          </View>

          <Text style={[stiller.filmAdi, { color: renkler.baslikMetni }]}>
            {film.title}
          </Text>

          {Boolean(film.original_title) && (
            <Text style={[stiller.orijinalAd, { color: renkler.acikMetin }]}>
              {film.original_title}
            </Text>
          )}

          {yesilRozet && (
            <View
              style={[
                stiller.yesilRozet,
                {
                  backgroundColor: renkler.yesilArkaPlan,
                  borderColor: renkler.yesilSinir,
                },
              ]}
            >
              <FontAwesome5
                name="award"
                style={[stiller.yesilIkon, { color: renkler.yesilMetin }]}
              />
              <Text style={[stiller.yesilYazi, { color: renkler.yesilMetin }]}>
                Yüksek Puan · {film.rt_score} / 100
              </Text>
            </View>
          )}
        </View>

        {/* Kaydet / Çıkar ve Paylaş Butonları */}
        <View style={stiller.aksiyonSatiri}>
          <Pressable
            onPress={kaydetVeyaCikar}
            style={({ pressed }) => [
              stiller.kaydetButonu,
              kayitliMi
                ? {
                    backgroundColor: renkler.hataArkaPlan,
                    borderColor: renkler.hataSinir,
                  }
                : {
                    backgroundColor: renkler.birincil,
                    borderColor: renkler.birincil,
                  },
              pressed && stiller.basili,
            ]}
          >
            <FontAwesome5
              name="bookmark"
              style={[
                stiller.butonIkon,
                { color: kayitliMi ? renkler.hataMetin : renkler.beyaz },
              ]}
              solid={kayitliMi}
            />
            <Text
              style={[
                stiller.butonYazi,
                { color: kayitliMi ? renkler.hataMetin : renkler.beyaz },
              ]}
            >
              {kayitliMi ? 'Kaydedildi · Çıkar' : 'Kaydet'}
            </Text>
          </Pressable>

          <Pressable
            onPress={filmiPaylas}
            style={({ pressed }) => [
              stiller.paylasButonu,
              {
                backgroundColor: renkler.kart,
                borderColor: renkler.birincil,
              },
              pressed && stiller.basili,
            ]}
          >
            <FontAwesome5
              name="share-alt"
              style={[stiller.butonIkon, { color: renkler.birincil }]}
            />
            <Text style={[stiller.butonYazi, { color: renkler.birincil }]}>
              Paylaş
            </Text>
          </Pressable>
        </View>

        {/* Depolama hatası varsa göster */}
        {Boolean(kayitHatasi) && (
          <View
            style={[
              stiller.uyariKutusu,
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

        {/* Film Bilgileri */}
        <View
          style={[
            stiller.bilgiKarti,
            { backgroundColor: renkler.kart, borderColor: renkler.sinir },
          ]}
        >
          <View style={stiller.bilgiSatiri}>
            <View
              style={[
                stiller.bilgiKutusu,
                { backgroundColor: renkler.arkaPlan },
              ]}
            >
              <FontAwesome5
                name="calendar-alt"
                style={[stiller.bilgiIkon, { color: renkler.birincil }]}
              />
              <Text style={[stiller.etiket, { color: renkler.acikMetin }]}>
                Yayın Yılı
              </Text>
              <Text
                style={[stiller.deger, { color: renkler.baslikMetni }]}
                numberOfLines={1}
              >
                {film.release_date || 'Bilinmiyor'}
              </Text>
            </View>

            <View
              style={[
                stiller.bilgiKutusu,
                { backgroundColor: renkler.arkaPlan },
              ]}
            >
              <FontAwesome5
                name="clock"
                style={[stiller.bilgiIkon, { color: renkler.birincil }]}
              />
              <Text style={[stiller.etiket, { color: renkler.acikMetin }]}>
                Süre
              </Text>
              <Text
                style={[stiller.deger, { color: renkler.baslikMetni }]}
                numberOfLines={1}
              >
                {sureMetni}
              </Text>
            </View>

            <View
              style={[
                stiller.bilgiKutusu,
                { backgroundColor: renkler.arkaPlan },
              ]}
            >
              <FontAwesome5
                name="star"
                style={[stiller.puanIkon, { color: renkler.vurgu }]}
                solid
              />
              <Text style={[stiller.etiket, { color: renkler.acikMetin }]}>
                Puan (RT)
              </Text>
              <Text
                style={[stiller.deger, { color: renkler.baslikMetni }]}
                numberOfLines={1}
              >
                {film.rt_score ? `${film.rt_score} / 100` : 'Bilinmiyor'}
              </Text>
            </View>
          </View>

          <View
            style={[stiller.yonetmenSatiri, { borderTopColor: renkler.sinir }]}
          >
            <View
              style={[
                stiller.yonetmenIkonKutu,
                { backgroundColor: renkler.rozetArkaPlani },
              ]}
            >
              <FontAwesome5
                name="user-tie"
                style={[stiller.yonetmenIkon, { color: renkler.birincil }]}
              />
            </View>
            <View style={stiller.yonetmenYaziAlan}>
              <Text style={[stiller.etiket, { color: renkler.acikMetin }]}>
                Yönetmen
              </Text>
              <Text
                style={[stiller.yonetmenAdi, { color: renkler.baslikMetni }]}
              >
                {film.director || 'Bilinmiyor'}
              </Text>
            </View>
          </View>
        </View>

        {/* Film Özeti */}
        <View
          style={[
            stiller.ozetKarti,
            { backgroundColor: renkler.kart, borderColor: renkler.sinir },
          ]}
        >
          <View style={stiller.ozetBaslikSatir}>
            <FontAwesome5
              name="align-left"
              style={[stiller.bilgiIkon, { color: renkler.birincil }]}
            />
            <Text style={[stiller.ozetBaslik, { color: renkler.baslikMetni }]}>
              Film Özeti
            </Text>
          </View>
          <Text style={[stiller.ozetYazi, { color: renkler.altMetin }]}>
            {film.description || 'Bu film için açıklama bulunmuyor.'}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  icerik: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 16,
  },
  ustKart: {
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 8,
    elevation: 2,
  },
  afisKutusu: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    marginBottom: 8,
    elevation: 4,
  },
  afis: {
    width: '100%',
    height: '100%',
  },
  yerTutucu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  yerTutucuIkon: {
    fontSize: 34,
    marginBottom: 10,
  },
  yerTutucuYazi: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  filmAdi: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 28,
  },
  orijinalAd: {
    fontSize: 15,
    textAlign: 'center',
  },
  yesilRozet: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  yesilIkon: {
    fontSize: 13,
  },
  yesilYazi: {
    fontSize: 13,
    fontWeight: '700',
  },
  aksiyonSatiri: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  kaydetButonu: {
    flex: 1,
    minWidth: 150,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 50,
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1.5,
  },
  paylasButonu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 50,
    minWidth: 112,
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1.5,
  },
  butonIkon: {
    fontSize: 15,
  },
  butonYazi: {
    fontSize: 15,
    fontWeight: '700',
  },
  uyariKutusu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
  bilgiKarti: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 14,
    elevation: 2,
  },
  bilgiSatiri: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  bilgiKutusu: {
    flex: 1,
    minWidth: 84,
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 8,
    gap: 4,
  },
  bilgiIkon: {
    fontSize: 15,
  },
  puanIkon: {
    fontSize: 15,
  },
  etiket: {
    fontSize: 12,
  },
  deger: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  yonetmenSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  yonetmenIkonKutu: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yonetmenIkon: {
    fontSize: 16,
  },
  yonetmenYaziAlan: {
    flex: 1,
    gap: 2,
  },
  yonetmenAdi: {
    fontSize: 15,
    fontWeight: '700',
  },
  ozetKarti: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 10,
    elevation: 2,
  },
  ozetBaslikSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ozetBaslik: {
    fontSize: 16,
    fontWeight: '700',
  },
  ozetYazi: {
    fontSize: 15,
    lineHeight: 24,
  },
  hataEkran: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  hataIkon: {
    fontSize: 34,
  },
  hataBaslik: {
    fontSize: 17,
    fontWeight: '700',
  },
  geriButon: {
    marginTop: 6,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  geriYazi: {
    fontWeight: '700',
  },
  basili: {
    opacity: 0.85,
  },
});
