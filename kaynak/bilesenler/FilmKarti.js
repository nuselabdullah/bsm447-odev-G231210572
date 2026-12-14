import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useTema } from '../baglam/TemaBaglami';
import { yuksekPuanRozetiGosterilmeliMi } from '../yardimcilar/sureDonustur';

export default function FilmKarti({
  film,
  dokunuldugunda,
  kayitliMi = false,
  cikarildiginda,
}) {
  const { aktifTema } = useTema();
  const { renkler } = aktifTema;
  const [gorselHatali, setGorselHatali] = useState(false);

  useEffect(() => {
    setGorselHatali(false);
  }, [film?.image]);

  const gorselVar =
    typeof film?.image === 'string' &&
    film.image.trim().length > 0 &&
    !gorselHatali;

  const yuksekPuanli = yuksekPuanRozetiGosterilmeliMi(film?.rt_score);

  return (
    <View
      style={[
        stiller.kart,
        { backgroundColor: renkler.kart, borderColor: renkler.sinir },
      ]}
    >
      <Pressable
        onPress={dokunuldugunda}
        style={({ pressed }) => [stiller.satir, pressed && stiller.basili]}
      >
        {/* Film Afişi */}
        <View
          style={[stiller.afisKutusu, { backgroundColor: renkler.yerTutucu }]}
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
                style={[stiller.yerTutucuIkon, { color: renkler.yerTutucuIkon }]}
              />
              <Text
                style={[stiller.yerTutucuYazi, { color: renkler.acikMetin }]}
              >
                Afiş Yok
              </Text>
            </View>
          )}
        </View>

        {/* Film Bilgileri */}
        <View style={stiller.bilgiAlani}>
          <View>
            <View style={stiller.baslikSatiri}>
              <Text
                style={[stiller.filmAdi, { color: renkler.baslikMetni }]}
                numberOfLines={2}
              >
                {film?.title || 'İsimsiz Film'}
              </Text>

              <View style={stiller.sagIkonlar}>
                {kayitliMi && !cikarildiginda && (
                  <FontAwesome5
                    name="bookmark"
                    style={[stiller.kayitIkon, { color: renkler.birincil }]}
                    solid
                  />
                )}
                <FontAwesome5
                  name="chevron-right"
                  style={[stiller.okIkon, { color: renkler.acikMetin }]}
                />
              </View>
            </View>

            {Boolean(film?.original_title) && (
              <Text
                style={[stiller.orijinalAd, { color: renkler.acikMetin }]}
                numberOfLines={1}
              >
                {film.original_title}
              </Text>
            )}
          </View>

          <View style={stiller.altBilgi}>
            <View style={stiller.rozetler}>
              <View
                style={[
                  stiller.yilRozeti,
                  { backgroundColor: renkler.rozetArkaPlani },
                ]}
              >
                <FontAwesome5
                  name="calendar-alt"
                  style={[stiller.yilIkon, { color: renkler.birincil }]}
                />
                <Text style={[stiller.yilYazi, { color: renkler.birincil }]}>
                  {film?.release_date || '-'}
                </Text>
              </View>

              {Boolean(film?.rt_score) && (
                <View
                  style={[
                    stiller.puanRozeti,
                    yuksekPuanli
                      ? {
                          backgroundColor: renkler.yesilArkaPlan,
                          borderWidth: 1,
                          borderColor: renkler.yesilSinir,
                        }
                      : { backgroundColor: renkler.vurguArkaPlan },
                  ]}
                >
                  <FontAwesome5
                    name={yuksekPuanli ? 'award' : 'star'}
                    style={[
                      stiller.puanIkon,
                      {
                        color: yuksekPuanli ? renkler.yesilMetin : renkler.vurgu,
                      },
                    ]}
                    solid
                  />
                  <Text
                    style={[
                      stiller.puanYazi,
                      {
                        color: yuksekPuanli ? renkler.yesilMetin : renkler.vurgu,
                      },
                    ]}
                  >
                    {film.rt_score}
                  </Text>
                </View>
              )}
            </View>

            {Boolean(film?.director) && (
              <View style={stiller.yonetmenSatiri}>
                <FontAwesome5
                  name="user"
                  style={[stiller.yonetmenIkon, { color: renkler.acikMetin }]}
                />
                <Text
                  style={[stiller.yonetmenYazi, { color: renkler.altMetin }]}
                  numberOfLines={1}
                >
                  {film.director}
                </Text>
              </View>
            )}
          </View>
        </View>
      </Pressable>

      {/* Kaydedilenler ekranında çıkar butonu */}
      {Boolean(cikarildiginda) && (
        <View
          style={[
            stiller.altButonAlani,
            {
              borderTopColor: renkler.sinir,
              backgroundColor: renkler.arkaPlan,
            },
          ]}
        >
          <Pressable
            onPress={cikarildiginda}
            style={({ pressed }) => [
              stiller.cikarButonu,
              {
                backgroundColor: renkler.hataArkaPlan,
                borderColor: renkler.hataSinir,
              },
              pressed && stiller.basili,
            ]}
          >
            <FontAwesome5
              name="trash-alt"
              style={[stiller.cikarIkon, { color: renkler.hataMetin }]}
            />
            <Text style={[stiller.cikarYazi, { color: renkler.hataMetin }]}>
              Kaydedilenlerden Çıkar
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const stiller = StyleSheet.create({
  kart: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  satir: {
    flexDirection: 'row',
    padding: 12,
  },
  basili: {
    opacity: 0.85,
  },
  afisKutusu: {
    width: 80,
    height: 116,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 14,
  },
  afis: {
    width: '100%',
    height: '100%',
  },
  yerTutucu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  yerTutucuIkon: {
    fontSize: 20,
    marginBottom: 6,
  },
  yerTutucuYazi: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  bilgiAlani: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'space-between',
    paddingVertical: 2,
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
    lineHeight: 21,
  },
  sagIkonlar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  kayitIkon: {
    fontSize: 13,
  },
  okIkon: {
    fontSize: 12,
  },
  orijinalAd: {
    fontSize: 13,
    marginTop: 3,
  },
  altBilgi: {
    gap: 7,
    marginTop: 10,
  },
  rozetler: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  yilRozeti: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    gap: 5,
  },
  yilIkon: {
    fontSize: 11,
  },
  yilYazi: {
    fontSize: 12,
    fontWeight: '700',
  },
  puanRozeti: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 999,
    gap: 5,
  },
  puanIkon: {
    fontSize: 10,
  },
  puanYazi: {
    fontSize: 12,
    fontWeight: '700',
  },
  yonetmenSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  yonetmenIkon: {
    fontSize: 11,
  },
  yonetmenYazi: {
    flex: 1,
    fontSize: 13,
  },
  altButonAlani: {
    borderTopWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  cikarButonu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 38,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  cikarIkon: {
    fontSize: 13,
  },
  cikarYazi: {
    fontSize: 13,
    fontWeight: '700',
  },
});
