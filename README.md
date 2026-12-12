# Ghibli Arşivi

**BSM447 Mobil Uygulama Geliştirme** dersi kapsamında Expo ve React Native (JavaScript) ile geliştirilen Studio Ghibli film arşivi uygulaması.

---

## Proje Bilgileri

- **Öğrenci Numarası:** `G231210572`
- **Proje Adı:** Ghibli Arşivi (`GhibliArsivi`)
- **Depo Adı:** `bsm447-odev-G231210572`
- **Konu:** Studio Ghibli API (`https://ghibliapi.vercel.app/films`) üzerinden filmleri listeleme, arama, detay görüntüleme ve cihaza kalıcı olarak kaydetme
- **Varyant:** `K23-b` — Yalnızca **2001 ve sonrasında** yayımlanan Studio Ghibli filmlerinin gösterilmesi (2001 öncesi filmler uygulama state'ine alınmaz)
- **Ek Kural:** `10 – Sekme rozeti` — Alt navigasyondaki **Kaydedilenler** sekmesinde kaydedilen film sayısını gösteren canlı sayısal rozet (`tabBarBadge`). Kayıt eklendiğinde veya silindiğinde anında güncellenir, hiç kayıt yoksa gizlenir ve uygulama yeniden açıldığında kalıcı depodaki gerçek kayıt sayısıyla eşleşir.

---

## Temel Özellikler

- **Film Listesi (2001+):** Canlı API verisi çekme, yalnızca 2001 ve sonrası filmleri filtreleme, afiş yüklenemezse yer tutucu gösterme, 90 ve üzeri puanlarda yeşil rozet.
- **Anlık Arama:** Film adına göre büyük/küçük harf duyarsız ve Türkçe karakter destekli arama, tek dokunuşla temizleme ve boş sonuç ekranı.
- **Film Detayı:** Afiş, orijinal ad, yayın yılı, saat/dakika biçiminde süre (`X sa Y dk`), Rotten Tomatoes puanı, 90+ yüksek puan yeşil rozeti, yönetmen, kaydırılabilir film özeti ve **Kaydet / Çıkar** butonu.
- **Kaydedilenler:** Kayıtlı filmlerin listelenmesi, tekrar kayıt engeli (`id` bazlı tekilleştirme), tek dokunuşla çıkarma ve boş liste yönlendirmesi.
- **Hata Yönetimi:** Yüklenme göstergesi (`ActivityIndicator`), 12 sn zaman aşımı, internet/sunucu hata mesajları, **Tekrar Dene** butonu ve depolama hata kontrolü.

---

## Kullanılan Teknolojiler

- **React Native** (`0.88.1`) & **React** (`19.3.0`)
- **Expo** (`~58.0.26`) & **Expo Go**
- **JavaScript** (ES6+)
- **React Navigation** (`@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`)
- **@react-native-async-storage/async-storage** (`2.2.0`)
- **@expo/vector-icons** (`FontAwesome5`)
- **react-native-safe-area-context** & **react-native-screens**
- **Studio Ghibli API** (`fetch` + `AbortController`)

---

## Kalıcı Veri Yöntemi

Kaydedilen filmler cihazda **`@react-native-async-storage/async-storage`** kullanılarak `@GhibliArsivi:kaydedilenFilmler` anahtarı altında JSON formatında kalıcı olarak saklanır:

- Uygulama açıldığında `KayitBaglami` (Context API) üzerinden mevcut kayıtlar okunur ve tüm ekranlar ile **Kaydedilenler** sekme rozeti gerçek kayıt sayısıyla senkronize edilir.
- Aynı filmin birden fazla kez kaydedilmesi `id` bazlı tekilleştirme (`filmleriTekillestir`) ile engellenir.
- Art arda hızlı kaydet/çıkar işlemlerinde veri tutarsızlığını önlemek için yazma işlemleri sıralı kuyruk üzerinden yürütülür; olası bir depolama hatasında önceki liste geri yüklenir ve kullanıcıya Türkçe uyarı gösterilir.

---

## Kurulum Adımları

### Gereksinimler
- Node.js (LTS) ve npm
- Telefonunuzda **Expo Go** uygulaması (veya Android/iOS emülatör)

### Projeyi Çalıştırma (Windows PowerShell)

```powershell
# 1. Depoyu bilgisayara klonlayın
git clone https://github.com/nuselabdullah/bsm447-odev-G231210572.git

# 2. Proje klasörüne girin
Set-Location bsm447-odev-G231210572

# 3. Bağımlılıkları kurun
npm install

# 4. Expo geliştirme sunucusunu başlatın
npx expo start
```

Terminalde görünen QR kodunu **Expo Go** uygulaması ile okutarak uygulamayı cihazınızda açabilirsiniz.

---

## Ekran Görüntüleri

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

- **Uygulama Tanıtım Videosu:** *Henüz yüklenmedi. En fazla 1 dakikalık ekran kaydı hazırlandığında bağlantı buraya eklenecektir.*
