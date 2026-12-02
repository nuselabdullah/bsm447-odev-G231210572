// Gerekli React Native bileşenleri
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
  const metinVarMi = deger.length > 0;

  return (
    <View style={stiller.kapsayici}>
      {/* Sol Arama İkonu */}
      <FontAwesome5 name="search" style={stiller.aramaIkonu} />

      {/* Metin Giriş Alanı (TextInput) */}
      <TextInput
        style={stiller.girisAlani}
        value={deger}
        onChangeText={degistiginde}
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
          style={stiller.temizleButonu}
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
    borderWidth: 1,
    borderColor: tema.renkler.sinir,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  aramaIkonu: {
    fontSize: 15,
    color: tema.renkler.acikMetin,
    marginRight: 10,
  },
  girisAlani: {
    flex: 1,
    fontSize: 15,
    color: tema.renkler.baslikMetni,
    paddingVertical: 8,
  },
  temizleButonu: {
    marginLeft: 8,
    padding: 4,
  },
  temizleIkonu: {
    fontSize: 18,
    color: tema.renkler.acikMetin,
  },
});
