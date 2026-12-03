// Gerekli Expo ve güvenli alan bileşenleri
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Uygulama navigasyon yapısı (Stack + Bottom Tab)
import UygulamaNavigasyonu from './kaynak/navigasyon/UygulamaNavigasyonu';

// Ana Uygulama Bileşeni
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <UygulamaNavigasyonu />
    </SafeAreaProvider>
  );
}
