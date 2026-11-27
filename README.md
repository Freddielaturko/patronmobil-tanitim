# PatronMobil tanıtım sitesi

Web Programlama II vize projesi. Salih Mert Anarol

Kendi geliştirdiğim PatronMobil uygulaması (patronmobil.net.tr) için dört sayfalık bir tanıtım sitesi hazırladım. Site sadece HTML, CSS ve JavaScript ile yazıldı, herhangi bir kütüphane ya da framework kullanmadım. `index.html` dosyasını tarayıcıda açmak yeterli veya canlı adresten ulaşılabilir.

Canlı adres: https://freddielaturko.github.io/patronmobil-tanitim/

## Sayfalar

| Dosya | Sayfa | İçerik |
|---|---|---|
| `index.html` | Anasayfa | Giriş bölümü, gün sonu fişi animasyonu, panel ekran görüntüsü, telefon görünümü, video yönlendirmesi |
| `ozellikler.html` | Özellikler | Modüller, sıralanabilir ödeme tipi tablosu, uyarı sesi ve bildirim denemesi, arama denemesi |
| `nasil-calisir.html` | Nasıl çalışır? | Dört adım, tanıtım videosu, karşılaştırma tablosu, sık sorulan sorular |
| `iletisim.html` | İletişim | Doğrulamalı iletişim formu, iletişim bilgileri, Google Haritalar iframe'i |

## JavaScript ile yaptıklarım (`js/main.js`)

- Mobil menüyü açıp kapatma (Esc ile de kapanıyor)
- Tabloyu sütun başlığına göre sıralama
- Uyarı sesini çalıp sağ altta bildirim gösterme
- Yazdıkça listeyi süzen arama ve eşleşen kısmı işaretleme
- Sık sorulan sorularda tek cevabın açık kalması
- Form doğrulama, karakter sayacı ve gönderim sonrası özet

Site statik olduğu için formun arkasında bir sunucu yok, gönderimi JavaScript tarafında karşılayıp özet gösteriyorum.

## Klasör yapısı

```
css/style.css     ortak stil dosyası
js/main.js        ortak script dosyası
img/              logo ve uygulama ekranları
video/            tanıtım videosu ve kapak görselleri
ses/              bildirim sesi (mp3 ve ogg)
fonts/            Bricolage Grotesque ve IBM Plex Mono (SIL Open Font License)
```

Ekran görüntülerini uygulamamın gizlilik politikası gereği gerçek verilerden almadım, videoyu ve sesi bu proje için kendim ürettim. Ekranlardaki rakamlar ve işletme adları örnek veridir.
