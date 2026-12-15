# Kurgu Okuru 📚

BSM447 Mobil Uygulama Geliştirme dersi için yaptığım dönem ödevi. Kısaca kurgu (fiction) etiketli blog yazılarını okuyabildiğin, beğendiklerini kaydedip sonra tekrar açabildiğin küçük bir uygulama.

- **Öğrenci:** Nihat Kocukoğlu, B221210054
- **Konu:** K32 · Blog Okuyucu
- **Varyant:** c · "fiction" etiketli yazılar
- **Ek kural:** 5 · Yükleniyor ve hata ekranı
- **Kalıcı veri:** AsyncStorage
- **API:** https://dummyjson.com/posts/tag/fiction

## Neler yapabiliyor?

Uygulamada üç ekran var. Liste ile Kaydedilenler alttaki sekmelerde duruyor, bir yazıya dokununca Detay ekranı bunların üstüne açılıyor.

**Liste:** Açılınca yazıları DummyJSON'dan çekiyor ve her yazının başlığını, kaç beğeni aldığını ve kaç kez okunduğunu gösteriyor. Üstteki kutuya bir şey yazınca liste anında süzülüyor. Büyük/küçük harf fark etmiyor, "TREE" yazsan da "tree" yazsan da aynı sonuç geliyor.

**Detay:** Yazının tamamı, beğenmeme sayısı ve tahmini okuma süresi burada. Okuma süresini kelime sayısını dakikada 200 kelimeye bölerek hesapladım. Yazının etiketleri altta küçük çipler olarak duruyor. Birine dokununca o etiketteki diğer yazılar ayrı bir listede açılıyor. Yazıyı kaydetme ve kaydedilenlerden çıkarma düğmesi de bu ekranda.

**Kaydedilenler:** Kaydettiğin yazılar burada listeleniyor. Kayıtları AsyncStorage'da tuttuğum için uygulamayı tamamen kapatıp açsan da yerinde duruyorlar.

### Ek kural: yükleniyor ve hata ekranı

Veri gelene kadar ekranın ortasında dönen bir gösterge ve "Yükleniyor…" yazısı çıkıyor. İnternet yoksa ya da sunucu cevap vermezse uygulama çökmüyor; bir hata mesajı ve "Tekrar dene" düğmesi gösteriyor. İnternet gelince düğmeye basmak yeterli, liste yeniden yükleniyor. Bunu uçak modunu açarak denedim, videonun başında da görünüyor.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler | İnternet yokken |
|---|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) | ![Hata](screenshots/hata.png) |

## Bağlantılar

- **APK:** _(EAS Build bağlantısı buraya)_
- **Ekran kaydı (1 dk'dan kısa):** [video/ekran-kaydi.mp4](video/ekran-kaydi.mp4)

Videoda sırayla şunlar var: internet kapalıyken açılan hata ekranı, internet açılınca "Tekrar dene" ile yüklenen liste, "RAIN" yazınca küçük harfli "rain" başlığını bulan arama, bir yazının detayı ve kaydedilmesi, #magical etiketine dokununca açılan liste, Kaydedilenler sekmesi ve en son uygulama tamamen kapatılıp açıldıktan sonra yerinde duran kayıtlar.

## Nasıl çalıştırılır?

```bash
npm install
npx expo start
```

Terminalde çıkan QR kodu telefondaki Expo Go ile okutman yeterli. Proje Expo SDK 57 ile yazıldı, Expo Go'nun da bu sürümü desteklemesi gerekiyor. Telefonla bilgisayar aynı ağda değilse `npx expo start --tunnel` ile açılabiliyor.

APK'yı şu komutla ürettim:

```bash
eas build -p android --profile preview
```

## Kod nerede?

```
App.js                       navigasyon: alt sekmeler ve Stack
src/screens/ListScreen.js    liste, arama, yükleniyor/hata ekranı
src/screens/DetailScreen.js  detay, etiket çipleri, okuma süresi, kaydet düğmesi
src/screens/SavedScreen.js   kaydedilenler
src/components/PostRow.js    listedeki tek satır
src/storage.js               AsyncStorage ile kaydetme, silme, okuma
```

## Kullandıklarım

React Native, Expo, React Navigation (Bottom Tab ve Native Stack), AsyncStorage. Veriler [DummyJSON](https://dummyjson.com)'dan geliyor.
