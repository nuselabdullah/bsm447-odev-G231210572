import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KayitSaglayici } from './kaynak/baglam/KayitBaglami';
import { TemaSaglayici, useTema } from './kaynak/baglam/TemaBaglami';
import UygulamaNavigasyonu from './kaynak/navigasyon/UygulamaNavigasyonu';

function UygulamaIcerigi() {
  const { koyuMod } = useTema();

  return (
    <>
      <StatusBar style={koyuMod ? 'light' : 'dark'} />
      <UygulamaNavigasyonu />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TemaSaglayici>
        <KayitSaglayici>
          <UygulamaIcerigi />
        </KayitSaglayici>
      </TemaSaglayici>
    </SafeAreaProvider>
  );
}
