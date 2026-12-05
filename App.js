// Gerekli Expo ve güvenli alan bileşenleri
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Kaydedilen filmler bağlam sağlayıcısı ve uygulama navigasyonu
import { KayitSaglayici } from './kaynak/baglam/KayitBaglami';
import UygulamaNavigasyonu from './kaynak/navigasyon/UygulamaNavigasyonu';

// Ana Uygulama Bileşeni
export default function App() {
  return (
    <SafeAreaProvider>
      <KayitSaglayici>
        <StatusBar style="dark" />
        <UygulamaNavigasyonu />
      </KayitSaglayici>
    </SafeAreaProvider>
  );
}
