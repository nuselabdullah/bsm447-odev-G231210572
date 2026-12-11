// Gerekli React hook'ları ve React Native bileşenleri
import { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Proje içi bağlam, tema ve yardımcı fonksiyonlar
import { useKayitlar } from '../baglam/KayitBaglami';
import { tema } from '../sabitler/tema';
import {
  sureyiSaatDakikaFormatinaDonustur,
  yuksekPuanRozetiGosterilmeliMi,
} from '../yardimcilar/sureDonustur';

// Seçilen filmin tüm detaylarını gösteren ve kaydetme/çıkarma sunan Stack ekranı
export default function FilmDetayEkrani({ route, navigation }) {
  // 1. route.params üzerinden aktarılan seçili filmi al
  const film = route.params?.film;

  // Küçük ve büyük ekranlarda afiş boyutunu uyumlu ayarlamak için pencere genişliği
  const { width: ekranGenisligi } = useWindowDimensions();
  const afisGenisligi = Math.min(200, Math.max(150, ekranGenisligi * 0.48));
  const afisYuksekligi = Math.round(afisGenisligi * 1.45);

  // Kalıcı kayıt bağlamı (AsyncStorage + anlık sekme rozeti güncellemesi + hata yönetimi)
  const {
    filmKayitliMiKontrol,
    kayitDurumunuDegistir,
    kayitHatasi,
    kayitHatasiniTemizle,
  } = useKayitlar();

  // Afiş görseli yüklenemezse yer tutucu göstermek için durum
  const [gorselHatali, setGorselHatali] = useState(false);

  // Farklı bir film açıldığında görsel ve eski kayıt hata durumunu sıfırla
  useEffect(() => {
    setGorselHatali(false);
    kayitHatasiniTemizle();
  }, [film?.id, film?.image, kayitHatasiniTemizle]);

  // Film verisi aktarılmadıysa güvenli geri dönüş ekranı göster
  if (!film) {
    return (
      <SafeAreaView style={stiller.hataKapsayici}>
        <FontAwesome5 name="exclamation-circle" style={stiller.hataIkon} />
        <Text style={stiller.hataBaslik}>Film bilgisi bulunamadı</Text>
        <Pressable
          style={({ pressed }) => [
            stiller.geriButonu,
            pressed && stiller.butonBasili,
          ]}
          onPress={() => navigation.goBack()}
        >
          <Text style={stiller.geriButonMetni}>Listeye Dön</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // 2. Süre, 90+ yeşil rozet ve kayıt durumu hesaplamaları
  const bicimlendirilmisSure = sureyiSaatDakikaFormatinaDonustur(
    film.running_time
  );
  const yesilRozetGoster = yuksekPuanRozetiGosterilmeliMi(film.rt_score);
  const gecerliGorselAdresi =
    typeof film.image === 'string' && film.image.trim().length > 0;
  const gorselGosterilebilirMi = gecerliGorselAdresi && !gorselHatali;
  const kayitliMi = filmKayitliMiKontrol(film.id);

  // Kaydet / Kaydedilenlerden Çıkar butonuna basıldığında çalışır
  const kaydetButonunaBasildi = async () => {
    await kayitDurumunuDegistir(film);
  };

  return (
    <SafeAreaView style={stiller.kapsayici} edges={['bottom', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={stiller.kaydirmaIcerigi}
        showsVerticalScrollIndicator={false}
      >
        {/* Üst Poster Vitrini */}
        <View style={stiller.vitrinAlani}>
          <View
            style={[
              stiller.afisKapsayici,
              { width: afisGenisligi, height: afisYuksekligi },
            ]}
          >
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
        </View>

        {/* Tutarlı Kaydet / Kaydedilenlerden Çıkar Butonu */}
        <Pressable
          onPress={kaydetButonunaBasildi}
          style={({ pressed }) => [
            stiller.kaydetButonu,
            kayitliMi ? stiller.kayitliButon : stiller.kaydetBirincilButon,
            pressed && stiller.butonBasili,
          ]}
          accessibilityRole="button"
          accessibilityLabel={
            kayitliMi
              ? `${film.title} filmini kaydedilenlerden çıkar`
              : `${film.title} filmini kaydet`
          }
        >
          <FontAwesome5
            name="bookmark"
            style={
              kayitliMi ? stiller.kayitliButonIkon : stiller.kaydetButonIkon
            }
            solid={kayitliMi}
          />
          <Text
            style={
              kayitliMi ? stiller.kayitliButonMetin : stiller.kaydetButonMetin
            }
          >
            {kayitliMi ? 'Kaydedildi · Çıkar' : 'Kaydet'}
          </Text>
        </Pressable>

        {/* AsyncStorage Yazma Hatası Uyarı Bandı */}
        {Boolean(kayitHatasi) && (
          <View style={stiller.depolamaHataKutusu}>
            <FontAwesome5
              name="exclamation-triangle"
              style={stiller.depolamaHataIkon}
            />
            <Text style={stiller.depolamaHataMetni}>{kayitHatasi}</Text>
            <Pressable
              onPress={kayitHatasiniTemizle}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Hata mesajını kapat"
            >
              <FontAwesome5 name="times" style={stiller.depolamaHataKapat} />
            </Pressable>
          </View>
        )}

        {/* Temel Bilgiler Kartı (Yayın Yılı, Süre, Puan ve Yönetmen) */}
        <View style={stiller.bilgiKarti}>
          <View style={stiller.bilgiIzgarasi}>
            {/* Yayın Yılı */}
            <View style={stiller.bilgiKutusu}>
              <FontAwesome5 name="calendar-alt" style={stiller.bilgiIkon} />
              <Text style={stiller.bilgiEtiketi}>Yayın Yılı</Text>
              <Text style={stiller.bilgiDegeri} numberOfLines={1}>
                {film.release_date || 'Bilinmiyor'}
              </Text>
            </View>

            {/* Çalışma Süresi (Saat ve Dakika Formatı) */}
            <View style={stiller.bilgiKutusu}>
              <FontAwesome5 name="clock" style={stiller.bilgiIkon} />
              <Text style={stiller.bilgiEtiketi}>Süre</Text>
              <Text style={stiller.bilgiDegeri} numberOfLines={1}>
                {bicimlendirilmisSure}
              </Text>
            </View>

            {/* Rotten Tomatoes Puanı */}
            <View style={stiller.bilgiKutusu}>
              <FontAwesome5 name="star" style={stiller.puanIkon} solid />
              <Text style={stiller.bilgiEtiketi}>Puan (RT)</Text>
              <Text style={stiller.bilgiDegeri} numberOfLines={1}>
                {film.rt_score ? `${film.rt_score} / 100` : 'Bilinmiyor'}
              </Text>
            </View>
          </View>

          {/* Yönetmen Satırı */}
          <View style={stiller.yonetmenSatiri}>
            <View style={stiller.yonetmenIkonKutusu}>
              <FontAwesome5 name="user-tie" style={stiller.yonetmenIkon} />
            </View>
            <View style={stiller.yonetmenMetinAlani}>
              <Text style={stiller.bilgiEtiketi}>Yönetmen</Text>
              <Text style={stiller.yonetmenAdi}>
                {film.director || 'Bilinmiyor'}
              </Text>
            </View>
          </View>
        </View>

        {/* Uzun Film Açıklamaları İçin Kaydırılabilir Özet Kartı */}
        <View style={stiller.aciklamaKarti}>
          <View style={stiller.bolumBaslikSatiri}>
            <FontAwesome5 name="align-left" style={stiller.bolumIkon} />
            <Text style={stiller.bolumBasligi}>Film Özeti</Text>
          </View>
          <Text style={stiller.aciklamaMetni}>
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
    backgroundColor: tema.renkler.arkaPlan,
  },
  kaydirmaIcerigi: {
    paddingHorizontal: tema.bosluk.orta,
    paddingTop: tema.bosluk.kucuk,
    paddingBottom: tema.bosluk.buyuk,
    gap: tema.bosluk.orta,
  },
  vitrinAlani: {
    backgroundColor: tema.renkler.kart,
    borderRadius: tema.yaricap.buyuk,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    paddingVertical: tema.bosluk.buyuk,
    paddingHorizontal: tema.bosluk.orta,
    alignItems: 'center',
    gap: tema.bosluk.orta,
    ...tema.golge.kart,
  },
  afisKapsayici: {
    borderRadius: tema.yaricap.orta,
    overflow: 'hidden',
    backgroundColor: tema.renkler.yerTutucuArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    ...tema.golge.afis,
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
    fontSize: 34,
    color: tema.renkler.yerTutucuIkon,
    marginBottom: 10,
  },
  yerTutucuMetni: {
    fontSize: tema.yaziBoyutu.kucuk,
    fontWeight: '600',
    color: tema.renkler.acikMetin,
    textAlign: 'center',
  },
  baslikBolumu: {
    alignItems: 'center',
    width: '100%',
    gap: 6,
  },
  filmAdi: {
    fontSize: 22,
    fontWeight: '800',
    color: tema.renkler.baslikMetni,
    textAlign: 'center',
    lineHeight: 28,
  },
  orijinalAd: {
    fontSize: tema.yaziBoyutu.normal,
    color: tema.renkler.acikMetin,
    textAlign: 'center',
  },
  yesilRozet: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    backgroundColor: tema.renkler.yesilRozetArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.yesilRozetSinir,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: tema.yaricap.tam,
  },
  yesilRozetIkon: {
    fontSize: 13,
    color: tema.renkler.yesilRozetMetin,
  },
  yesilRozetMetni: {
    fontSize: tema.yaziBoyutu.kucuk,
    fontWeight: '700',
    color: tema.renkler.yesilRozetMetin,
  },
  kaydetButonu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: 50,
    borderRadius: tema.yaricap.orta,
    paddingHorizontal: tema.bosluk.orta,
    borderWidth: 1.5,
  },
  kaydetBirincilButon: {
    backgroundColor: tema.renkler.birincil,
    borderColor: tema.renkler.birincil,
  },
  kayitliButon: {
    backgroundColor: tema.renkler.hataArkaPlan,
    borderColor: tema.renkler.hataSinir,
  },
  kaydetButonIkon: {
    fontSize: 16,
    color: tema.renkler.beyaz,
  },
  kaydetButonMetin: {
    fontSize: tema.yaziBoyutu.normal,
    fontWeight: '700',
    color: tema.renkler.beyaz,
  },
  kayitliButonIkon: {
    fontSize: 16,
    color: tema.renkler.hataMetin,
  },
  kayitliButonMetin: {
    fontSize: tema.yaziBoyutu.normal,
    fontWeight: '700',
    color: tema.renkler.hataMetin,
  },
  depolamaHataKutusu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: tema.renkler.hataArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.hataSinir,
    borderRadius: tema.yaricap.kucuk,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  depolamaHataIkon: {
    fontSize: 15,
    color: tema.renkler.hataMetin,
  },
  depolamaHataMetni: {
    flex: 1,
    fontSize: tema.yaziBoyutu.kucuk,
    color: tema.renkler.hataMetin,
    lineHeight: 19,
  },
  depolamaHataKapat: {
    fontSize: 14,
    color: tema.renkler.hataMetin,
  },
  bilgiKarti: {
    backgroundColor: tema.renkler.kart,
    borderRadius: tema.yaricap.buyuk,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    padding: tema.bosluk.orta,
    gap: 14,
    ...tema.golge.kart,
  },
  bilgiIzgarasi: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  bilgiKutusu: {
    flex: 1,
    minWidth: 84,
    alignItems: 'center',
    backgroundColor: tema.renkler.arkaPlan,
    borderRadius: tema.yaricap.kucuk,
    paddingVertical: 12,
    paddingHorizontal: 8,
    gap: 4,
  },
  bilgiIkon: {
    fontSize: 15,
    color: tema.renkler.birincil,
    marginBottom: 2,
  },
  puanIkon: {
    fontSize: 15,
    color: tema.renkler.vurgu,
    marginBottom: 2,
  },
  bilgiEtiketi: {
    fontSize: tema.yaziBoyutu.xKucuk,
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
    borderRadius: tema.yaricap.kucuk,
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
    minWidth: 0,
    gap: 2,
  },
  yonetmenAdi: {
    fontSize: tema.yaziBoyutu.normal,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
  },
  aciklamaKarti: {
    backgroundColor: tema.renkler.kart,
    borderRadius: tema.yaricap.buyuk,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    padding: tema.bosluk.orta,
    gap: 10,
    ...tema.golge.kart,
  },
  bolumBaslikSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bolumIkon: {
    fontSize: 14,
    color: tema.renkler.birincil,
  },
  bolumBasligi: {
    fontSize: 16,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
  },
  aciklamaMetni: {
    fontSize: tema.yaziBoyutu.normal,
    lineHeight: 24,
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
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: tema.yaricap.kucuk,
    backgroundColor: tema.renkler.birincil,
  },
  geriButonMetni: {
    color: tema.renkler.beyaz,
    fontWeight: '700',
  },
  butonBasili: {
    opacity: 0.85,
  },
});
