import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useTema } from '../baglam/TemaBaglami';

export default function AramaKutusu({
  deger,
  degistiginde,
  temizle,
  gonderildiginde,
  odakKaybedildiginde,
  yerTutucuMetin = 'Film adına göre ara...',
}) {
  const [odakli, setOdakli] = useState(false);
  const { aktifTema } = useTema();
  const { renkler } = aktifTema;

  return (
    <View
      style={[
        stiller.kapsayici,
        {
          backgroundColor: renkler.kart,
          borderColor: odakli ? renkler.birincil : renkler.sinir,
        },
      ]}
    >
      <FontAwesome5
        name="search"
        style={[
          stiller.ikon,
          { color: odakli ? renkler.birincil : renkler.acikMetin },
        ]}
      />

      <TextInput
        style={[stiller.giris, { color: renkler.baslikMetni }]}
        value={deger}
        onChangeText={degistiginde}
        onSubmitEditing={gonderildiginde}
        onFocus={() => setOdakli(true)}
        onBlur={() => {
          setOdakli(false);
          if (odakKaybedildiginde) {
            odakKaybedildiginde();
          }
        }}
        placeholder={yerTutucuMetin}
        placeholderTextColor={renkler.acikMetin}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />

      {deger.length > 0 && (
        <Pressable onPress={temizle} style={stiller.temizleButonu}>
          <FontAwesome5
            name="times-circle"
            style={[stiller.temizleIkonu, { color: renkler.acikMetin }]}
            solid
          />
        </Pressable>
      )}
    </View>
  );
}

const stiller = StyleSheet.create({
  kapsayici: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 46,
  },
  ikon: {
    fontSize: 15,
    marginRight: 10,
  },
  giris: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 10,
  },
  temizleButonu: {
    marginLeft: 8,
    padding: 4,
  },
  temizleIkonu: {
    fontSize: 18,
  },
});
