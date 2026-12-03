// Gerekli React Native bileşenleri
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Uygulama tema sabitleri
import { tema } from '../sabitler/tema';

// Alt sekmede yer alan Kaydedilenler ekranı
export default function KaydedilenlerEkrani() {
  return (
    <SafeAreaView style={stiller.kapsayici} edges={['top', 'left', 'right']}>
      {/* Üst Başlık */}
      <View style={stiller.ustBolum}>
        <View style={stiller.rozet}>
          <Text style={stiller.rozetMetni}>BSM447 · Koleksiyon</Text>
        </View>
        <Text style={stiller.baslik}>Kaydedilenler</Text>
        <Text style={stiller.altBaslik}>
          İzlemek veya saklamak istediğin Studio Ghibli filmleri burada listelenecek
        </Text>
      </View>

      {/* Boş Durum İçeriği */}
      <View style={stiller.icerik}>
        <View style={stiller.ikonKutusu}>
          <FontAwesome5 name="bookmark" style={stiller.ikon} />
        </View>
        <Text style={stiller.bosBaslik}>Henüz kaydedilen film yok</Text>
        <Text style={stiller.bosAciklama}>
          Film Listesi sekmesinden 2001 ve sonrası filmleri inceleyebilir, detaylarına
          göz atabilirsin. Kaydetme özelliği bir sonraki aşamada eklenecek.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: tema.renkler.arkaPlan,
  },
  ustBolum: {
    paddingHorizontal: tema.bosluk.orta,
    paddingTop: tema.bosluk.kucuk,
    paddingBottom: tema.bosluk.orta,
    borderBottomWidth: 1,
    borderBottomColor: tema.renkler.sinir,
  },
  rozet: {
    alignSelf: 'flex-start',
    backgroundColor: tema.renkler.rozetArkaPlani,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
    marginBottom: 8,
  },
  rozetMetni: {
    color: tema.renkler.birincil,
    fontSize: 12,
    fontWeight: '700',
  },
  baslik: {
    fontSize: 26,
    fontWeight: '800',
    color: tema.renkler.baslikMetni,
    marginBottom: 4,
  },
  altBaslik: {
    fontSize: 14,
    color: tema.renkler.altMetin,
    lineHeight: 20,
  },
  icerik: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: tema.bosluk.buyuk,
  },
  ikonKutusu: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: tema.renkler.rozetArkaPlani,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  ikon: {
    fontSize: 28,
    color: tema.renkler.birincil,
  },
  bosBaslik: {
    fontSize: 18,
    fontWeight: '700',
    color: tema.renkler.baslikMetni,
    marginBottom: 8,
    textAlign: 'center',
  },
  bosAciklama: {
    fontSize: 14,
    color: tema.renkler.altMetin,
    textAlign: 'center',
    lineHeight: 21,
  },
});
