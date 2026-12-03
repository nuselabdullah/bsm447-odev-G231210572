// Gerekli React hook'ları ve React Native bileşenleri
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Uygulama tema sabitleri
import { tema } from '../sabitler/tema';

// Tek bir filmi kart biçiminde gösteren yeniden kullanılabilir bileşen
export default function FilmKarti({ film, dokunuldugunda }) {
  // Görsel yüklenemezse yer tutucu göstermek için hata durumu
  const [gorselHatali, setGorselHatali] = useState(false);

  // Kart başka bir film için yeniden kullanıldığında görsel hata durumunu sıfırla
  useEffect(() => {
    setGorselHatali(false);
  }, [film?.image]);

  // Afiş adresi geçerli mi ve yükleme hatası oluşmadı mı kontrol et
  const gorselGosterilebilirMi = Boolean(film?.image) && !gorselHatali;

  return (
    <Pressable
      onPress={dokunuldugunda}
      style={({ pressed }) => [stiller.kart, pressed && stiller.kartBasili]}
      accessibilityRole="button"
      accessibilityLabel={`${film.title} detaylarını aç`}
    >
      {/* Sol Bölüm: Film Afişi veya Yer Tutucu */}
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
            <Text style={stiller.yerTutucuMetni}>Afiş Yok</Text>
          </View>
        )}
      </View>

      {/* Sağ Bölüm: Film Adı, Orijinal Adı, Yayın Yılı ve Yönetmen */}
      <View style={stiller.bilgiAlani}>
        <View style={stiller.ustBilgi}>
          <View style={stiller.baslikSatiri}>
            <Text style={stiller.filmAdi} numberOfLines={2}>
              {film.title}
            </Text>
            <FontAwesome5 name="chevron-right" style={stiller.detayOku} />
          </View>

          {Boolean(film.original_title) && (
            <Text style={stiller.orijinalAd} numberOfLines={1}>
              {film.original_title}
            </Text>
          )}
        </View>

        <View style={stiller.altBilgiSatiri}>
          {/* Yayın Yılı Rozeti */}
          <View style={stiller.yilRozeti}>
            <FontAwesome5 name="calendar-alt" style={stiller.yilIkon} />
            <Text style={stiller.yilMetni}>{film.release_date}</Text>
          </View>

          {/* Yönetmen Bilgisi */}
          {Boolean(film.director) && (
            <View style={stiller.yonetmenSatiri}>
              <FontAwesome5 name="user" style={stiller.yonetmenIkon} />
              <Text style={stiller.yonetmenMetni} numberOfLines={1}>
                {film.director}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const stiller = StyleSheet.create({
  kart: {
    flexDirection: 'row',
    backgroundColor: tema.renkler.kart,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  kartBasili: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  afisKapsayici: {
    width: 84,
    height: 122,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: tema.renkler.yerTutucuArkaPlan,
    marginRight: 14,
  },
  afisGorseli: {
    width: '100%',
    height: '100%',
  },
  yerTutucu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    backgroundColor: tema.renkler.yerTutucuArkaPlan,
  },
  yerTutucuIkon: {
    fontSize: 22,
    color: tema.renkler.yerTutucuIkon,
    marginBottom: 6,
  },
  yerTutucuMetni: {
    fontSize: 11,
    fontWeight: '600',
    color: tema.renkler.acikMetin,
    textAlign: 'center',
  },
  bilgiAlani: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  ustBilgi: {
    gap: 4,
  },
  baslikSatiri: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  filmAdi: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
    lineHeight: 22,
  },
  detayOku: {
    fontSize: 12,
    color: tema.renkler.acikMetin,
    marginTop: 5,
  },
  orijinalAd: {
    fontSize: 13,
    color: tema.renkler.acikMetin,
  },
  altBilgiSatiri: {
    gap: 8,
    marginTop: 10,
  },
  yilRozeti: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: tema.renkler.rozetArkaPlani,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    gap: 6,
  },
  yilIkon: {
    fontSize: 12,
    color: tema.renkler.birincil,
  },
  yilMetni: {
    fontSize: 13,
    fontWeight: '700',
    color: tema.renkler.birincil,
  },
  yonetmenSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  yonetmenIkon: {
    fontSize: 11,
    color: tema.renkler.acikMetin,
  },
  yonetmenMetni: {
    flex: 1,
    fontSize: 13,
    color: tema.renkler.altMetin,
  },
});
