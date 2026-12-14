# Vikipedi Gündemi (İngilizce Vikipedi)

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi

| | |
|---|---|
| **Öğrenci no** | B241210300 |
| **Konu** | K34 · Vikipedi Gündemi |
| **Varyant** | b · İngilizce Vikipedi |
| **Ek kural** | 3 · Kayıt sayısı ve "Sonuç bulunamadı" |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |

## Uygulama ne yapıyor?

İngilizce Vikipedi'de **dün en çok okunan makaleleri** listeler.

- **Liste:** Veri, uygulama çalışırken `https://en.wikipedia.org/api/rest_v1/feed/featured/{YYYY}/{AA}/{GG}` adresinden (`mostread.articles`) dünün tarihiyle çekilir; o gün boş gelirse bir önceki gün denenir. Her satırda sıra, başlık, küçük resim ve görüntülenme sayısı bulunur. Sayı en yüksek değere oranlanıp yatay çubukla gösterilir ve "12,4 B" biçiminde kısaltılır. Üstteki arama kutusu listeyi büyük/küçük harfe duyarsız süzer.
- **Detay:** Açıklama, özet, "Kaydet / Kaydedilenlerden çıkar" ve "Vikipedi'de aç" düğmeleri. Kayıt, ekrana navigasyon parametresiyle (`route.params`) gelir.
- **Kaydedilenler:** Kaydedilen makaleler AsyncStorage'da saklanır; uygulama kapatılıp açılınca yerinde durur.
- **Ek kural 3:** Listenin üstünde "N kayıt" yazar ve aramayla güncellenir; sonuç yoksa "Sonuç bulunamadı" yazar.

Navigasyon: React Navigation ile Bottom Tab (Liste, Kaydedilenler) + Stack (Detay).

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](ekran-goruntuleri/liste.png) | ![Detay](ekran-goruntuleri/detay.png) | ![Kaydedilenler](ekran-goruntuleri/kaydedilenler.png) |

## Bağlantılar

- **APK:** https://expo.dev/artifacts/eas/-HKm5m8c4cfRUDGbAH45J0-twT3sysntdHJAQGLj9vc.apk
- **Ekran kaydı:** https://youtu.be/AC7xCfG9TPA

## Çalıştırma

```bash
npm install
npx expo start
```

## Kullanılanlar

Expo SDK 58 · React Native · React Navigation (bottom-tabs, native-stack) · AsyncStorage
