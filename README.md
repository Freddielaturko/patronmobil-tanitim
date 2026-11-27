# PatronMobil tanıtım sitesi

Web Programlama II vize projesi. Salih Mert Anarol

Kendi geliştirdiğim PatronMobil uygulaması (patronmobil.net.tr) için dört sayfalık bir tanıtım sitesi hazırladım. Site sadece HTML, CSS ve JavaScript ile yazıldı, herhangi bir kütüphane ya da framework kullanmadım. `index.html` dosyasını tarayıcıda açmak yeterli.

Canlı adres: https://freddielaturko.github.io/patronmobil-tanitim/

## Sayfalar

| Dosya | Sayfa | İçerik |
|---|---|---|
| `index.html` | Anasayfa | Giriş bölümü, gün sonu fişi animasyonu, panel ekran görüntüsü, telefon görünümü, video yönlendirmesi |
| `ozellikler.html` | Özellikler | Modüller, sıralanabilir ödeme tipi tablosu, uyarı sesi ve bildirim denemesi, arama denemesi |
| `nasil-calisir.html` | Nasıl çalışır? | Dört adım, tanıtım videosu, karşılaştırma tablosu, sık sorulan sorular |
| `iletisim.html` | İletişim | Doğrulamalı iletişim formu, iletişim bilgileri, Google Haritalar iframe'i |

## Vize şartları nerede

- **Dört sayfa:** yukarıdaki tablo. Dört sayfada da aynı üst menü ve alt bilgi var, bulunduğum sayfa menüde işaretli.
- **Düzen:** menü üstte sabit, dar ekranda açılır menüye dönüşüyor. Renkler PatronMobil'in kendi renkleri (#0F3D2E ve #10B981).
- **Resim:** `img/` klasöründeki uygulama ekranları ve logo (`<img>`).
- **Video:** `nasil-calisir.html` içinde `<video>` etiketiyle `video/tanitim.mp4`.
- **Ses:** `ozellikler.html` içinde `<audio>` etiketiyle `ses/bildirim.mp3` (yedeği `.ogg`).
- **Tablo:** `ozellikler.html` (ödeme tipleri, başlığa tıklayınca sıralanıyor) ve `nasil-calisir.html` (karşılaştırma).
- **Çerçeve:** `iletisim.html` içinde Google Haritalar `<iframe>`.
- **Form:** `iletisim.html` içinde metin, e-posta, telefon, select, radio, checkbox ve textarea alanları olan form.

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

Ekran görüntülerini, videoyu ve sesi bu proje için kendim ürettim. Ekranlardaki rakamlar ve işletme adları örnek veridir.
