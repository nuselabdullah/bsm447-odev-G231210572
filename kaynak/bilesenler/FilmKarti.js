// Gerekli React hook'ları ve React Native bileşenleri
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Uygulama tema sabitleri ve puan rozeti yardımcısı
import { tema } from '../sabitler/tema';
import { yuksekPuanRozetiGosterilmeliMi } from '../yardimcilar/sureDonustur';

// Tek bir filmi kart biçiminde gösteren yeniden kullanılabilir bileşen
export default function FilmKarti({
  film,
  dokunuldugunda,
  kayitliMi = false,
  cikarildiginda,
}) {
  // Görsel yüklenemezse yer tutucu göstermek için hata durumu
  const [gorselHatali, setGorselHatali] = useState(false);

  // Kart başka bir film için yeniden kullanıldığında görsel hata durumunu sıfırla
  useEffect(() => {
    setGorselHatali(false);
  }, [film?.image]);

  // Afiş adresi geçerli bir metin mi ve yükleme hatası oluşmadı mı kontrol et
  const gecerliGorselAdresi =
    typeof film?.image === 'string' && film.image.trim().length > 0;
  const gorselGosterilebilirMi = gecerliGorselAdresi && !gorselHatali;
  const yuksekPuanliMi = yuksekPuanRozetiGosterilmeliMi(film?.rt_score);
  const filmBasligi = film?.title || 'İsimsiz Film';

  return (
    <View style={stiller.kart}>
      <Pressable
        onPress={dokunuldugunda}
        style={({ pressed }) => [
          stiller.icerikSatiri,
          pressed && stiller.kartBasili,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${filmBasligi} detaylarını aç`}
      >
        {/* Sol Bölüm: Film Afişi veya Yer Tutucu */}
        <View style={stiller.afisKapsayici}>
          {gorselGosterilebilirMi ? (
            <Image
              source={{ uri: film.image }}
              style={stiller.afisGorseli}
              resizeMode="cover"
              onError={() => setGorselHatali(true)}
              accessibilityLabel={`${filmBasligi} film afişi`}
            />
          ) : (
            <View style={stiller.yerTutucu}>
              <FontAwesome5 name="film" style={stiller.yerTutucuIkon} />
              <Text style={stiller.yerTutucuMetni}>Afiş Yok</Text>
            </View>
          )}
        </View>

        {/* Sağ Bölüm: Film Adı, Orijinal Adı, Yayın Yılı, Puan ve Yönetmen */}
        <View style={stiller.bilgiAlani}>
          <View style={stiller.ustBilgi}>
            <View style={stiller.baslikSatiri}>
              <Text style={stiller.filmAdi} numberOfLines={2}>
                {filmBasligi}
              </Text>

              <View style={stiller.sagIkonGrubu}>
                {kayitliMi && !cikarildiginda && (
                  <FontAwesome5
                    name="bookmark"
                    style={stiller.kayitliIkon}
                    solid
                  />
                )}
                <FontAwesome5 name="chevron-right" style={stiller.detayOku} />
              </View>
            </View>

            {Boolean(film.original_title) && (
              <Text style={stiller.orijinalAd} numberOfLines={1}>
                {film.original_title}
              </Text>
            )}
          </View>

          <View style={stiller.altBilgiAlani}>
            <View style={stiller.rozetSatiri}>
              {/* Yayın Yılı Rozeti */}
              <View style={stiller.yilRozeti}>
                <FontAwesome5 name="calendar-alt" style={stiller.yilIkon} />
                <Text style={stiller.yilMetni}>{film?.release_date || '—'}</Text>
              </View>

              {/* Rotten Tomatoes Puan Rozeti (90 ve üzeri yeşil rozet) */}
              {Boolean(film?.rt_score) && (
                <View
                  style={[
                    stiller.puanRozeti,
                    yuksekPuanliMi && stiller.yesilPuanRozeti,
                  ]}
                >
                  <FontAwesome5
                    name={yuksekPuanliMi ? 'award' : 'star'}
                    style={[
                      stiller.puanIkon,
                      yuksekPuanliMi && stiller.yesilPuanIkon,
                    ]}
                    solid
                  />
                  <Text
                    style={[
                      stiller.puanMetni,
                      yuksekPuanliMi && stiller.yesilPuanMetni,
                    ]}
                  >
                    {film.rt_score}
                  </Text>
                </View>
              )}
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

      {/* Kaydedilenler ekranında gösterilen tutarlı Çıkar butonu */}
      {Boolean(cikarildiginda) && (
        <View style={stiller.aksiyonAlani}>
          <Pressable
            onPress={cikarildiginda}
            style={({ pressed }) => [
              stiller.cikarButonu,
              pressed && stiller.butonBasili,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`${film.title} filmini kaydedilenlerden çıkar`}
          >
            <FontAwesome5 name="trash-alt" style={stiller.cikarIkon} />
            <Text style={stiller.cikarMetni}>Kaydedilenlerden Çıkar</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const stiller = StyleSheet.create({
  kart: {
    backgroundColor: tema.renkler.kart,
    borderRadius: tema.yaricap.buyuk,
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    marginBottom: tema.bosluk.ortaKucuk,
    overflow: 'hidden',
    ...tema.golge.kart,
  },
  icerikSatiri: {
    flexDirection: 'row',
    padding: tema.bosluk.ortaKucuk,
  },
  kartBasili: {
    opacity: 0.85,
  },
  afisKapsayici: {
    width: 80,
    height: 116,
    borderRadius: tema.yaricap.kucuk,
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
    fontSize: 20,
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
    minWidth: 0,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  ustBilgi: {
    gap: 3,
  },
  baslikSatiri: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  filmAdi: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
    lineHeight: 21,
  },
  sagIkonGrubu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  kayitliIkon: {
    fontSize: 13,
    color: tema.renkler.birincil,
  },
  detayOku: {
    fontSize: 12,
    color: tema.renkler.acikMetin,
  },
  orijinalAd: {
    fontSize: tema.yaziBoyutu.kucuk,
    color: tema.renkler.acikMetin,
  },
  altBilgiAlani: {
    gap: 7,
    marginTop: 10,
  },
  rozetSatiri: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  yilRozeti: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tema.renkler.rozetArkaPlani,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: tema.yaricap.tam,
    gap: 5,
  },
  yilIkon: {
    fontSize: 11,
    color: tema.renkler.birincil,
  },
  yilMetni: {
    fontSize: tema.yaziBoyutu.xKucuk,
    fontWeight: '700',
    color: tema.renkler.birincil,
  },
  puanRozeti: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tema.renkler.vurguArkaPlan,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: tema.yaricap.tam,
    gap: 5,
  },
  puanIkon: {
    fontSize: 10,
    color: tema.renkler.vurgu,
  },
  puanMetni: {
    fontSize: tema.yaziBoyutu.xKucuk,
    fontWeight: '700',
    color: tema.renkler.vurgu,
  },
  yesilPuanRozeti: {
    backgroundColor: tema.renkler.yesilRozetArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.yesilRozetSinir,
  },
  yesilPuanIkon: {
    color: tema.renkler.yesilRozetMetin,
  },
  yesilPuanMetni: {
    color: tema.renkler.yesilRozetMetin,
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
    fontSize: tema.yaziBoyutu.kucuk,
    color: tema.renkler.altMetin,
  },
  aksiyonAlani: {
    borderTopWidth: 1,
    borderTopColor: tema.renkler.sinir,
    paddingHorizontal: tema.bosluk.ortaKucuk,
    paddingVertical: 8,
    backgroundColor: tema.renkler.arkaPlan,
  },
  cikarButonu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 38,
    borderRadius: tema.yaricap.kucuk,
    backgroundColor: tema.renkler.hataArkaPlan,
    borderWidth: 1,
    borderColor: tema.renkler.hataSinir,
    paddingHorizontal: 12,
  },
  cikarIkon: {
    fontSize: 13,
    color: tema.renkler.hataMetin,
  },
  cikarMetni: {
    fontSize: tema.yaziBoyutu.kucuk,
    fontWeight: '700',
    color: tema.renkler.hataMetin,
  },
  butonBasili: {
    opacity: 0.8,
  },
});
