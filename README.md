# Ensar Karayay — Portfolyo

Statik, Türkçe/İngilizce oyun geliştirme ve 3B modelleme portfolyosu. Ana sayfa `index.html`, Basaban detay sayfası `proje-detay.html`. Derleme veya paket kurulumu gerektirmez; mevcut GitHub Pages yapısıyla çalışır.

## İçerik
- Kişisel tanıtım, seçili oyun projesi, 15 modelden oluşan filtrelenebilir galeri.
- Hakkımda, araçlar/beceriler, gerçek iletişim ve sosyal profil bağlantıları.
- Basaban için proje özeti, platform, araçlar, özellikler ve orijinal ekran görüntüleri.
- TR/EN seçimi, klavyeyle kullanılabilen görsel penceresi, azaltılmış hareket tercihi, mobil düzen.

## Ders tesliminden önce içerik tamamlaması
Bu liste resmî ders yönergesi veya uygunluk belgesi değildir. Mevcut bilgilerle doğrulanamayan kişisel bilgiler eklenmemiştir.

- Eğitim: okul, bölüm, tarih ve uygun olduğu ölçüde kısa özgeçmiş / gerçek CV dosyası.
- Basaban: kişisel rol, somut katkılar, ekip üyeleri ve görev dağılımı, üretim tarihleri.
- Tasarım süreci: problem, hedef oyuncu, prototipler, verilen kararların gerekçeleri.
- Test ve yineleme: gerçek oyuncu geri bildirimleri, yapılan değişiklikler ve öğrenilenler.
- Varsa oynanış videosu, tasarım dokümanı ve indirilebilir prototip.
- Model çalışmalarında varsa tel kafes, UV, materyal ve üretim süreci görselleri.
- Mağaza bağlantısının güncel erişilebilirliği ve öğretmenin özel teslim şartları.

Star Wars ve Chibi Sett çalışmaları galeri içinde hayran çalışması olarak işaretlidir. Ekip projesi kişisel üretim gibi sunulmaz.

## Düzenleme ve kontrol
İki dildeki metinler HTML içindeki `data-tr` ve `data-en` alanlarındadır. Görsel yolları `images/` altındadır. CSS `style.css`, etkileşimler `script.js` içindedir. `particles.js` ve `translations.js` eski sürümden korunmuştur; yeni sayfalarda yüklenmez.

Yerel kontrol: `python -m http.server 4173 --bind 127.0.0.1` ile sunup `http://127.0.0.1:4173` adresini açın. İsterseniz HTML dosyalarını doğrudan tarayıcıda açabilirsiniz; pano erişimi tarayıcı izinlerine bağlıdır.

Bu değişiklikte tarayıcı kontrolleri yerel dosyalarda yapıldı: 390, 768 ve 1440 piksel genişlikte taşma; galeri genişletme, kategori filtreleri, görsel penceresi, Escape, dilin korunması ve JavaScript hataları. Canlı yayına alınmadı.
