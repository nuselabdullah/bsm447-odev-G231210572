// Gerekli React hook'ları ve React Native bileşenleri
import { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Proje içi tema ve yardımcı fonksiyonlar
import { tema } from '../sabitler/tema';
import {
  sureyiSaatDakikaFormatinaDonustur,
  yuksekPuanRozetiGosterilmeliMi,
} from '../yardimcilar/sureDonustur';

// Seçilen filmin tüm detaylarını gösteren Stack ekranı
export default function FilmDetayEkrani({ route, navigation }) {
  // 1. route.params üzerinden aktarılan seçili filmi al
  const film = route.params?.film;

  // Afiş görseli yüklenemezse yer tutucu göstermek için durum
  const [gorselHatali, setGorselHatali] = useState(false);

  // Farklı bir film açıldığında görsel hata durumunu sıfırla
  useEffect(() => {
    setGorselHatali(false);
  }, [film?.image]);

  // Film verisi aktarılmadıysa güvenli geri dönüş ekranı göster
  if (!film) {
    return (
      <SafeAreaView style={stiller.hataKapsayici}>
        <FontAwesome5 name="exclamation-circle" style={stiller.hataIkon} />
        <Text style={stiller.hataBaslik}>Film bilgisi bulunamadı</Text>
        <Pressable
          style={stiller.geriButonu}
          onPress={() => navigation.goBack()}
        >
          <Text style={stiller.geriButonMetni}>Listeye Dön</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // 2. Süre ve puan rozeti hesaplamaları
  const bicimlendirilmisSure = sureyiSaatDakikaFormatinaDonustur(
    film.running_time
  );
  const yesilRozetGoster = yuksekPuanRozetiGosterilmeliMi(film.rt_score);
  const gorselGosterilebilirMi = Boolean(film.image) && !gorselHatali;

  return (
    <SafeAreaView style={stiller.kapsayici} edges={['bottom', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={stiller.kaydirmaIcerigi}
        showsVerticalScrollIndicator={false}
      >
        {/* Film Afişi */}
        <View style={stiller.afisBolumu}>
          <View style={stiller.afisKapsayici}>
            {gorselGosterilebilirMi ? (
              <Image
                source={{ uri: film.image }}
                style={stiller.afisGorseli}
                resizeMode="cover"
                onError={() => setGorselHatali(true)}
                accessibilityLabel={`${film.title} film afişi`}
              />
            ) : (
              <View style={stiller.yerTutucu}>
                <FontAwesome5 name="film" style={stiller.yerTutucuIkon} />
                <Text style={stiller.yerTutucuMetni}>Afiş Yüklenemedi</Text>
              </View>
            )}
          </View>
        </View>

        {/* Film Adı, Orijinal Adı ve 90+ Yeşil Rozet */}
        <View style={stiller.baslikBolumu}>
          <Text style={stiller.filmAdi}>{film.title}</Text>

          {Boolean(film.original_title) && (
            <Text style={stiller.orijinalAd}>{film.original_title}</Text>
          )}

          {/* rt_score 90 veya üzerindeyse yeşil rozet göster; altındaysa gösterme */}
          {yesilRozetGoster && (
            <View style={stiller.yesilRozet}>
              <FontAwesome5 name="award" style={stiller.yesilRozetIkon} />
              <Text style={stiller.yesilRozetMetni}>
                Yüksek Puan · {film.rt_score} / 100
              </Text>
            </View>
          )}
        </View>

        {/* Temel Bilgiler Kartı (Yayın Yılı, Süre, Puan, Yönetmen) */}
        <View style={stiller.bilgiKarti}>
          <View style={stiller.bilgiIzgarasi}>
            {/* Yayın Yılı */}
            <View style={stiller.bilgiKutusu}>
              <FontAwesome5 name="calendar-alt" style={stiller.bilgiIkon} />
              <Text style={stiller.bilgiEtiketi}>Yayın Yılı</Text>
              <Text style={stiller.bilgiDegeri}>{film.release_date}</Text>
            </View>

            {/* Çalışma Süresi (Saat ve Dakika Formatı) */}
            <View style={stiller.bilgiKutusu}>
              <FontAwesome5 name="clock" style={stiller.bilgiIkon} />
              <Text style={stiller.bilgiEtiketi}>Süre</Text>
              <Text style={stiller.bilgiDegeri}>{bicimlendirilmisSure}</Text>
            </View>

            {/* Rotten Tomatoes Puanı */}
            <View style={stiller.bilgiKutusu}>
              <FontAwesome5 name="star" style={stiller.bilgiIkon} solid />
              <Text style={stiller.bilgiEtiketi}>Puan (RT)</Text>
              <Text style={stiller.bilgiDegeri}>{film.rt_score} / 100</Text>
            </View>
          </View>

          {/* Yönetmen Satırı */}
          <View style={stiller.yonetmenSatiri}>
            <View style={stiller.yonetmenIkonKutusu}>
              <FontAwesome5 name="user-tie" style={stiller.yonetmenIkon} />
            </View>
            <View style={stiller.yonetmenMetinAlani}>
              <Text style={stiller.bilgiEtiketi}>Yönetmen</Text>
              <Text style={stiller.yonetmenAdi}>{film.director}</Text>
            </View>
          </View>
        </View>

        {/* Film Açıklaması Kartı */}
        <View style={stiller.aciklamaKarti}>
          <Text style={stiller.bolumBasligi}>Film Özeti</Text>
          <Text style={stiller.aciklamaMetni}>{film.description}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: tema.renkler.arkaPlan,
  },
  kaydirmaIcerigi: {
    paddingHorizontal: tema.bosluk.orta,
    paddingTop: tema.bosluk.orta,
    paddingBottom: tema.bosluk.buyuk,
    gap: 16,
  },
  afisBolumu: {
    alignItems: 'center',
  },
  afisKapsayici: {
    width: 210,
    height: 305,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: tema.renkler.yerTutucuArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  afisGorseli: {
    width: '100%',
    height: '100%',
  },
  yerTutucu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: tema.renkler.yerTutucuArkaPlan,
  },
  yerTutucuIkon: {
    fontSize: 36,
    color: tema.renkler.yerTutucuIkon,
    marginBottom: 10,
  },
  yerTutucuMetni: {
    fontSize: 13,
    fontWeight: '600',
    color: tema.renkler.acikMetin,
  },
  baslikBolumu: {
    alignItems: 'center',
    paddingHorizontal: tema.bosluk.kucuk,
    gap: 6,
  },
  filmAdi: {
    fontSize: 24,
    fontWeight: '800',
    color: tema.renkler.baslikMetni,
    textAlign: 'center',
    lineHeight: 30,
  },
  orijinalAd: {
    fontSize: 15,
    color: tema.renkler.acikMetin,
    textAlign: 'center',
  },
  yesilRozet: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
    backgroundColor: tema.renkler.yesilRozetArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.yesilRozetSinir,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  yesilRozetIkon: {
    fontSize: 14,
    color: tema.renkler.yesilRozetMetin,
  },
  yesilRozetMetni: {
    fontSize: 13,
    fontWeight: '700',
    color: tema.renkler.yesilRozetMetin,
  },
  bilgiKarti: {
    backgroundColor: tema.renkler.kart,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    padding: tema.bosluk.orta,
    gap: 14,
  },
  bilgiIzgarasi: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  bilgiKutusu: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: tema.renkler.arkaPlan,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    gap: 4,
  },
  bilgiIkon: {
    fontSize: 16,
    color: tema.renkler.birincil,
    marginBottom: 2,
  },
  bilgiEtiketi: {
    fontSize: 12,
    color: tema.renkler.acikMetin,
    fontWeight: '500',
  },
  bilgiDegeri: {
    fontSize: 14,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
    textAlign: 'center',
  },
  yonetmenSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: tema.renkler.sinir,
  },
  yonetmenIkonKutusu: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: tema.renkler.rozetArkaPlani,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yonetmenIkon: {
    fontSize: 16,
    color: tema.renkler.birincil,
  },
  yonetmenMetinAlani: {
    flex: 1,
    gap: 2,
  },
  yonetmenAdi: {
    fontSize: 15,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
  },
  aciklamaKarti: {
    backgroundColor: tema.renkler.kart,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    padding: tema.bosluk.orta,
    gap: 8,
  },
  bolumBasligi: {
    fontSize: 16,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
  },
  aciklamaMetni: {
    fontSize: 15,
    lineHeight: 23,
    color: tema.renkler.altMetin,
  },
  hataKapsayici: {
    flex: 1,
    backgroundColor: tema.renkler.arkaPlan,
    justifyContent: 'center',
    alignItems: 'center',
    padding: tema.bosluk.buyuk,
    gap: 12,
  },
  hataIkon: {
    fontSize: 34,
    color: tema.renkler.hataMetin,
  },
  hataBaslik: {
    fontSize: 17,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
  },
  geriButonu: {
    marginTop: 6,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: tema.renkler.birincil,
  },
  geriButonMetni: {
    color: tema.renkler.beyaz,
    fontWeight: '700',
  },
});
