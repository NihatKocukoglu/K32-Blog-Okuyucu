# Kurgu Okuru · BSM447 Dönem Ödevi

| | |
|---|---|
| **Öğrenci** | Nihat Kocukoğlu |
| **Öğrenci no** | B221210054 |
| **Konu** | K32 · Blog Okuyucu (DummyJSON Posts) |
| **Varyant** | c · "fiction" etiketli yazılar |
| **API** | https://dummyjson.com/posts/tag/fiction |
| **Ek kural** | 5 · Yükleniyor ve hata ekranı |
| **Kalıcı veri** | AsyncStorage (`@react-native-async-storage/async-storage`) |

## Uygulama ne yapar?

React Native + Expo ile yazılmış, üç ekranlı bir blog okuyucu.

- **Liste:** "fiction" etiketli yazıları API'den çeker (`fetch` + `useEffect`), `FlatList` ile listeler. Her satırda başlık, beğeni (`reactions.likes`) ve görüntülenme (`views`) sayısı var. Üstteki arama kutusu başlıkları büyük/küçük harfe duyarsız süzer.
- **Detay:** Yazının metni (`body`), beğenmeme sayısı (`reactions.dislikes`), okuma süresi ve etiketleri (`tags`). Yazı navigasyon parametresiyle gelir (`route.params`). "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Kaydedilenler:** Kaydedilen yazılar. AsyncStorage'da tutulduğu için uygulama kapatılıp açılınca yerinde durur.

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator); Detay, Stack Navigator ile bunların üstünde açılır.

### Konuya özel beklenti

- Detayda etiketler çip olarak görünür; bir çipe dokununca o etiketin yazıları `https://dummyjson.com/posts/tag/{etiket}` isteğiyle listelenir.
- Okuma süresi kelime sayısından hesaplanır (dakikada 200 kelime, en az 1 dakika).

### Ek kural 5 · Yükleniyor ve hata ekranı

- Veri gelirken ortada dönen gösterge ve "Yükleniyor…" yazısı görünür.
- İnternet yokken ya da sunucu hata verirse hata mesajı ve "Tekrar dene" düğmesi çıkar; düğme isteği yeniden gönderir.

## Ekran görüntüleri

Görseller `screenshots/` klasöründedir.

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## Bağlantılar

- **APK:** _(EAS Build bağlantısı buraya)_
- **Ekran kaydı (≤ 1 dk):** _(video bağlantısı buraya)_

## Çalıştırma

```bash
npm install
npx expo-doctor
npx expo start
```

Expo SDK 57 ile yazıldı; telefondaki Expo Go'nun SDK 57'yi desteklemesi gerekir.

APK üretimi:

```bash
eas build -p android --profile preview
```

## Proje yapısı

```
App.js                      Navigasyon (Bottom Tab + Stack)
src/screens/ListScreen.js   Liste ekranı (fetch, arama, yükleniyor/hata)
src/screens/DetailScreen.js Detay ekranı (etiket çipleri, okuma süresi, kaydet)
src/screens/SavedScreen.js  Kaydedilenler ekranı
src/components/PostRow.js   Liste satırı
src/storage.js              AsyncStorage ile kaydet / çıkar / oku
```
