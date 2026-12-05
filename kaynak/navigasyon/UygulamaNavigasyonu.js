// React Navigation temel bileşenleri ve yönlendiriciler
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Bağlam, ekranlar, tema ve sekme rozeti yardımcısı
import { useKayitlar } from '../baglam/KayitBaglami';
import FilmDetayEkrani from '../ekranlar/FilmDetayEkrani';
import FilmListesiEkrani from '../ekranlar/FilmListesiEkrani';
import KaydedilenlerEkrani from '../ekranlar/KaydedilenlerEkrani';
import { tema } from '../sabitler/tema';
import { sekmeRozetDegeriniHesapla } from '../yardimcilar/kayitYardimcisi';

// Stack ve Alt Sekme (Bottom Tab) yönlendiricilerini oluştur
const Yigin = createNativeStackNavigator();
const AltSekme = createBottomTabNavigator();

// Alt sekmelerde FilmListesi ve Kaydedilenler ekranlarını barındıran bileşen
function AnaSekmeler() {
  const { kaydedilenSayisi } = useKayitlar();
  const guvenliBosluklar = useSafeAreaInsets();

  // Ek Kural 10: Kayıt varsa sayıyı göster, hiç kayıt yoksa undefined ile rozeti gizle
  const kaydedilenlerRozeti = sekmeRozetDegeriniHesapla(kaydedilenSayisi);
  const altBosluk = Math.max(guvenliBosluklar.bottom, 8);

  return (
    <AltSekme.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: tema.renkler.birincil,
        tabBarInactiveTintColor: tema.renkler.acikMetin,
        tabBarStyle: {
          backgroundColor: tema.renkler.kart,
          borderTopWidth: 1,
          borderTopColor: tema.renkler.sinir,
          height: 58 + altBosluk,
          paddingTop: 8,
          paddingBottom: altBosluk,
          elevation: 8,
          shadowColor: '#13201C',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarIcon: ({ color, size, focused }) => {
          const ikonAdi =
            route.name === 'FilmListesi' ? 'film' : 'bookmark';
          return (
            <FontAwesome5
              name={ikonAdi}
              size={size - 3}
              color={color}
              solid={focused}
            />
          );
        },
      })}
    >
      <AltSekme.Screen
        name="FilmListesi"
        component={FilmListesiEkrani}
        options={{ title: 'Film Listesi' }}
      />
      <AltSekme.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          title: 'Kaydedilenler',
          // Ek Kural 10: Kaydedilen film sayısını gösteren canlı sekme rozeti
          tabBarBadge: kaydedilenlerRozeti,
          tabBarBadgeStyle: {
            backgroundColor: tema.renkler.sekmeRozetiArkaPlan,
            color: tema.renkler.sekmeRozetiMetin,
            fontSize: 11,
            fontWeight: '700',
            minWidth: 20,
            height: 20,
            lineHeight: 18,
            borderRadius: 10,
          },
        }}
      />
    </AltSekme.Navigator>
  );
}

// Kök Stack Navigator: Alt sekmeleri ve detay ekranını yönetir
export default function UygulamaNavigasyonu() {
  return (
    <NavigationContainer>
      <Yigin.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: tema.renkler.arkaPlan },
          headerTintColor: tema.renkler.birincil,
          headerTitleStyle: {
            color: tema.renkler.baslikMetni,
            fontSize: 17,
            fontWeight: '700',
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: tema.renkler.arkaPlan },
        }}
      >
        {/* Ana ekran: Alt sekmeler (FilmListesi + Kaydedilenler) */}
        <Yigin.Screen
          name="AnaSekmeler"
          component={AnaSekmeler}
          options={{ headerShown: false }}
        />

        {/* Stack üzerinden açılan Film Detay ekranı (geri dönme butonu otomatik gelir) */}
        <Yigin.Screen
          name="FilmDetay"
          component={FilmDetayEkrani}
          options={({ route }) => ({
            title: route.params?.film?.title || 'Film Detayı',
            headerBackTitle: 'Geri',
          })}
        />
      </Yigin.Navigator>
    </NavigationContainer>
  );
}
