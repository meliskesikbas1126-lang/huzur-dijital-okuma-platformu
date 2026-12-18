# Huzur – Etkileşimli Dijital Okuma

TÜBİTAK 2204-A · “Yeni Nesil Dijital Okuma: Etkileşimli Metinlerle Bütüncül Anlama”

Ahmet Hamdi Tanpınar’ın *Huzur* romanından seçilen bölüm için etkileşimli okuma sitesi.
Saf HTML + CSS + JavaScript ile yazılmıştır: derleme, sunucu, veritabanı, üyelik veya ücretli servis gerekmez.

## Klasör yapısı

```
index.html        Tüm sayfalar (#giris, #yazar, #donem, #okuma)
css/style.css     Tasarım (lacivert + parşömen), akıllı tahta ve telefon uyumu
js/data.js        17 seçili ifadenin açıklamaları  ← içerik düzeltmeleri buradan
js/gorseller.js   Görsellerin alt yazıları ve lisansları
js/app.js         Panel, ilerleme sayacı, harita, yazı boyutu, tam ekran
img/              Wikimedia Commons’tan alınmış görseller (kamuya açık / CC lisanslı)
```

## Bilgisayarda deneme

`index.html` dosyasına çift tıklamak yeterlidir (internet bağlantısı yalnızca yazı tipleri için gerekir).

## GitHub Pages ile ücretsiz yayınlama (önerilen)

1. https://github.com adresinde ücretsiz bir hesap açın (kredi kartı istenmez).
2. Sağ üstteki **+ → New repository** ile `huzur` adlı **Public** bir depo oluşturun.
3. Depo sayfasında **Add file → Upload files** deyin; bu klasördeki **içerikleri** (index.html, css, js, img) sürükleyip bırakın, **Commit changes** deyin.
4. **Settings → Pages** bölümünde *Source: Deploy from a branch*, *Branch: main / (root)* seçip **Save** deyin.
5. 1–2 dakika sonra site şu adreste açılır: `https://KULLANICIADI.github.io/huzur/`

### Güncelleme (aynı bağlantı korunur)
Depoda değiştirmek istediğiniz dosyayı aynı adla yeniden yükleyin (Add file → Upload files) ya da dosyayı açıp kalem simgesiyle düzenleyin. Adres değişmez; 1–2 dakika içinde yeni sürüm yayına girer. Depo adını veya kullanıcı adını değiştirmeyin; bağlantı onlara bağlıdır.

## Ücretsiz servislerin sınırları

- **GitHub Pages:** Depo en fazla 1 GB, aylık yaklaşık 100 GB trafik (bu site ~2 MB; binlerce öğrenci için fazlasıyla yeterli). Ücretsiz hesapta depo herkese açık (public) olmalıdır. Sayfa yalnızca statik dosya sunar (bu site için sorun değildir).
- **Netlify (alternatif):** Ücretsiz planda aylık 100 GB trafik. Hesapsız “Netlify Drop” yüklemeleri birkaç saat sonra silinir; kalıcı olması için ücretsiz hesap gerekir.
- **Yazı tipleri** Google Fonts’tan yüklenir. Okul ağı bunu engellerse site yine çalışır, yalnızca sistem yazı tipiyle görünür.

## Görsel lisansları

Tüm görseller Wikimedia Commons’tandır. Kamuya açık olanlar serbestçe kullanılabilir; CC BY-SA / CC0 lisanslı fotoğrafların sahibi ve lisansı her görselin altında yazılıdır. Bu bilgileri silmeyin.
