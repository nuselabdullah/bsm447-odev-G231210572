// Gerekli Expo ve güvenli alan bileşenleri
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Film listesi ana ekranı bileşeni
import FilmListesiEkrani from './kaynak/ekranlar/FilmListesiEkrani';

// Ana Uygulama Bileşeni
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <FilmListesiEkrani />
    </SafeAreaProvider>
  );
}
