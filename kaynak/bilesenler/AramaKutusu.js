// Gerekli React hook ve React Native bileşenleri
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Uygulama tema sabitleri
import { tema } from '../sabitler/tema';

// Film adına göre arama yapmak ve aramayı temizlemek için bileşen
export default function AramaKutusu({
  deger,
  degistiginde,
  temizle,
  yerTutucuMetin = 'Film adına göre ara...',
}) {
  const [odakliMi, setOdakliMi] = useState(false);
  const metinVarMi = deger.length > 0;

  return (
    <View style={[stiller.kapsayici, odakliMi && stiller.kapsayiciOdakli]}>
      {/* Sol Arama İkonu */}
      <FontAwesome5
        name="search"
        style={[stiller.aramaIkonu, odakliMi && stiller.aramaIkonuOdakli]}
      />

      {/* Metin Giriş Alanı (TextInput) */}
      <TextInput
        style={stiller.girisAlani}
        value={deger}
        onChangeText={degistiginde}
        onFocus={() => setOdakliMi(true)}
        onBlur={() => setOdakliMi(false)}
        placeholder={yerTutucuMetin}
        placeholderTextColor={tema.renkler.acikMetin}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Film arama kutusu"
      />

      {/* Metin Yazıldığında Görünecek Temizle Butonu */}
      {metinVarMi && (
        <Pressable
          style={({ pressed }) => [
            stiller.temizleButonu,
            pressed && stiller.basili,
          ]}
          onPress={temizle}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Aramayı temizle"
        >
          <FontAwesome5 name="times-circle" style={stiller.temizleIkonu} solid />
        </Pressable>
      )}
    </View>
  );
}

const stiller = StyleSheet.create({
  kapsayici: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tema.renkler.girisArkaPlani,
    borderWidth: 1.5,
    borderColor: tema.renkler.sinir,
    borderRadius: tema.yaricap.orta,
    paddingHorizontal: 14,
    minHeight: 48,
    ...tema.golge.kart,
  },
  kapsayiciOdakli: {
    borderColor: tema.renkler.birincil,
  },
  aramaIkonu: {
    fontSize: 15,
    color: tema.renkler.acikMetin,
    marginRight: 10,
  },
  aramaIkonuOdakli: {
    color: tema.renkler.birincil,
  },
  girisAlani: {
    flex: 1,
    fontSize: tema.yaziBoyutu.normal,
    color: tema.renkler.baslikMetni,
    paddingVertical: 10,
  },
  temizleButonu: {
    marginLeft: 8,
    padding: 4,
  },
  temizleIkonu: {
    fontSize: 18,
    color: tema.renkler.acikMetin,
  },
  basili: {
    opacity: 0.7,
  },
});
