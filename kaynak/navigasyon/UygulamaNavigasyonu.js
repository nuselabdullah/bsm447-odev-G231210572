import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';

import { useKayitlar } from '../baglam/KayitBaglami';
import { useTema } from '../baglam/TemaBaglami';
import FilmDetayEkrani from '../ekranlar/FilmDetayEkrani';
import FilmListesiEkrani from '../ekranlar/FilmListesiEkrani';
import KaydedilenlerEkrani from '../ekranlar/KaydedilenlerEkrani';
import { sekmeRozetDegeriniHesapla } from '../yardimcilar/kayitYardimcisi';

const Yigin = createNativeStackNavigator();
const AltSekme = createBottomTabNavigator();

// Alt sekme menüsü (Film Listesi ve Kaydedilenler)
function AnaSekmeler() {
  const { kaydedilenSayisi } = useKayitlar();
  const { aktifTema } = useTema();
  const guvenliBosluklar = useSafeAreaInsets();

  const rozetDegeri = sekmeRozetDegeriniHesapla(kaydedilenSayisi);
  const altBosluk = Math.max(guvenliBosluklar.bottom, 8);

  return (
    <AltSekme.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: aktifTema.renkler.birincil,
        tabBarInactiveTintColor: aktifTema.renkler.acikMetin,
        tabBarStyle: {
          backgroundColor: aktifTema.renkler.kart,
          borderTopWidth: 1,
          borderTopColor: aktifTema.renkler.sinir,
          height: 58 + altBosluk,
          paddingTop: 8,
          paddingBottom: altBosluk,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarIcon: ({ color, size, focused }) => {
          const ikonAdi = route.name === 'FilmListesi' ? 'film' : 'bookmark';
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
          tabBarBadge: rozetDegeri,
          tabBarBadgeStyle: {
            backgroundColor: aktifTema.renkler.sekmeRozeti,
            color: aktifTema.renkler.beyaz,
            fontSize: 11,
            fontWeight: '700',
          },
        }}
      />
    </AltSekme.Navigator>
  );
}

// Ana navigasyon yapısı
export default function UygulamaNavigasyonu() {
  const { aktifTema } = useTema();

  return (
    <NavigationContainer>
      <Yigin.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: aktifTema.renkler.arkaPlan },
          headerTintColor: aktifTema.renkler.birincil,
          headerTitleStyle: {
            color: aktifTema.renkler.baslikMetni,
            fontSize: 17,
            fontWeight: '700',
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: aktifTema.renkler.arkaPlan },
        }}
      >
        <Yigin.Screen
          name="AnaSekmeler"
          component={AnaSekmeler}
          options={{ headerShown: false }}
        />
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
