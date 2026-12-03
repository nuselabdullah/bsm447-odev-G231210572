// React Navigation temel bileşenleri ve yönlendiriciler
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// İkon kütüphanesi
import { FontAwesome5 } from '@expo/vector-icons';

// Ekranlar ve tema sabitleri
import FilmDetayEkrani from '../ekranlar/FilmDetayEkrani';
import FilmListesiEkrani from '../ekranlar/FilmListesiEkrani';
import KaydedilenlerEkrani from '../ekranlar/KaydedilenlerEkrani';
import { tema } from '../sabitler/tema';

// Stack ve Alt Sekme (Bottom Tab) yönlendiricilerini oluştur
const Yigin = createNativeStackNavigator();
const AltSekme = createBottomTabNavigator();

// Alt sekmelerde FilmListesi ve Kaydedilenler ekranlarını barındıran bileşen
function AnaSekmeler() {
  return (
    <AltSekme.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: tema.renkler.birincil,
        tabBarInactiveTintColor: tema.renkler.acikMetin,
        tabBarStyle: {
          backgroundColor: tema.renkler.kart,
          borderTopColor: tema.renkler.sinir,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size }) => {
          const ikonAdi =
            route.name === 'FilmListesi' ? 'film' : 'bookmark';
          return <FontAwesome5 name={ikonAdi} size={size - 3} color={color} />;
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
        options={{ title: 'Kaydedilenler' }}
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
          headerStyle: { backgroundColor: tema.renkler.kart },
          headerTintColor: tema.renkler.birincil,
          headerTitleStyle: {
            color: tema.renkler.baslikMetni,
            fontWeight: '700',
          },
          headerShadowVisible: false,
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
