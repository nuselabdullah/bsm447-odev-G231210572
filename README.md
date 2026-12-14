# Ghibli Arşivi

BSM447 Mobil Uygulama Geliştirme dersi için Expo ve React Native (JavaScript) ile geliştirilen Studio Ghibli film arşivi uygulaması.

## Genel Bilgiler

- **Öğrenci Numarası:** G231210572
- **Proje Adı:** Ghibli Arşivi
- **Konu:** K23 - Studio Ghibli API
- **Varyant:** b - 2001 ve sonrası filmler
- **Atanmış Ek Kural:** 10 - Sekme rozeti
- **API Adresi:** `https://ghibliapi.vercel.app/films`

## Proje Özellikleri

- Studio Ghibli API'sinden çalışma zamanında veri çekme ve yalnızca 2001 ve sonrasında yayımlanan filmleri filtreleme
- `FlatList` ve `keyExtractor` (`id`) ile performanslı film listesi (`title`, `image`, `release_date`)
- Büyük/küçük harf duyarsız ve Türkçe karakter destekli anlık arama (`TextInput`) + son 5 arama çipleri
- A→Z / Z→A sıralama, aşağı çekince yenileme, 10'ar 10'ar gösterme ("Daha fazla") ve kayıt sayısı / "Sonuç bulunamadı"
- Film detay ekranı (`director`, `running_time` → `"2 sa 4 dk"`, `rt_score`, `description`), 90+ puanlarda yeşil rozet ve **Paylaş** (`Share`)
- Kaydetme, tekrar kayıt engeli (`id`), silerken `"Emin misiniz?"` onayı (`Alert`) ve **Kaydedilenler** sekmesinde canlı sayısal sekme rozeti (0 kayıtta gizlenir)
- Karanlık / aydınlık tema anahtarı (seçim cihazda saklanır)
- Yükleniyor göstergesi (`ActivityIndicator`), Türkçe hata mesajları, "Tekrar Dene" düğmesi ve kırık görsellerde yer tutucu

## Kullanılan Teknolojiler

- React Native (`0.88.2`) ve React (`19.3.0`)
- Expo (`~58.1.2`), `expo-font`, `expo-status-bar`
- JavaScript
- React Navigation (`@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`)
- `@react-native-async-storage/async-storage`
- `@expo/vector-icons` (`FontAwesome5`)
- `react-native-safe-area-context` ve `react-native-screens`

## Kalıcı Veri Yöntemi

Uygulamada kalıcı depolama için `@react-native-async-storage/async-storage` kullanılmaktadır:

- Kaydedilen filmler `@GhibliArsivi:kaydedilenFilmler` anahtarında JSON olarak saklanır; uygulama açıldığında okunarak liste ve **Kaydedilenler** sekme rozeti güncellenir. Aynı filmin tekrar kaydedilmesi `id` kontrolü ile engellenir.
- Seçilen tema (`acik` / `koyu`) `@GhibliArsivi:temaModu` anahtarında, son 5 arama geçmişi ise `@GhibliArsivi:sonAramalar` anahtarında saklanır.

## Kurulum

```powershell
git clone https://github.com/nuselabdullah/bsm447-odev-G231210572.git
cd bsm447-odev-G231210572
npm install
npx expo start
```

Terminalde görünen QR kodu Expo Go uygulaması ile okutarak uygulamayı telefonunuzda açabilirsiniz.

## Ekran Görüntüleri

<<<<<<< HEAD
Üç ana ekranın görüntüleri alındığında aşağıdaki tablo doldurulacaktır:

| 1. Film Listesi Ekranı | 2. Film Detay Ekranı | 3. Kaydedilenler Ekranı |
| :---: | :---: | :---: |
| <img width="738" height="1600" alt="image" src="https://github.com/user-attachments/assets/871b9616-5149-4c63-a57a-bbf47d99d413" />| <img width="738" height="1600" alt="image" src="https://github.com/user-attachments/assets/c3ca537e-a4a4-41a5-9beb-4950a645b70c" />| <img width="738" height="1600" alt="image" src="https://github.com/user-attachments/assets/da072057-dd85-45e3-829f-741fafedeb38" />
|

---

## APK Bağlantısı

- **Android APK:** https://expo.dev/accounts/nuseybe/projects/GhibliArsivi/builds/2db17377-32ea-4b3c-9c6c-7e93bf9cb894

---

## Ekran Kaydı (Maks. 1 Dakika)

- **Uygulama Tanıtım Videosu:** https://drive.google.com/file/d/1d8Q_HQeJYb9Yz_UfAtw55UbywAg3w4Z0/view?usp=sharing
=======
- Film Listesi Ekranı: *(gerçek ekran görüntüsü alındığında eklenecektir)*
- Film Detay Ekranı: *(gerçek ekran görüntüsü alındığında eklenecektir)*
- Kaydedilenler Ekranı: *(gerçek ekran görüntüsü alındığında eklenecektir)*

## APK Bağlantısı

- Android APK: *(EAS Build tamamlandığında gerçek indirme bağlantısı eklenecektir)*

## Ekran Kaydı (Maks. 1 Dakika)

- Uygulama videosu: *(en fazla 1 dakikalık gerçek ekran kaydı yüklendiğinde eklenecektir)*
>>>>>>> 695113f (Mobil proje güncellemesi)
