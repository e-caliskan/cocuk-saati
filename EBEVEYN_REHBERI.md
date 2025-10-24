# 👨‍👩‍👧 Ebeveyn Rehberi

## 🔒 Şifre Sistemi

### Varsayılan Şifre
```
1234
```

### Şifre Nerede Kullanılır?
- ⏸️ **Zamanlayıcıyı Duraklatma** - Çocuk duraklatamaz
- 🔄 **Zamanlayıcıyı Sıfırlama** - Çocuk sıfırlayamaz
- ⚙️ **Ayarlar Menüsü** - Çocuk ayarlara giremez

### Şifre Nasıl Değiştirilir?
1. Sağ üst köşedeki **⚙️** butonuna tıklayın
2. Mevcut şifreyi girin (`1234`)
3. "🔒 Şifre" alanına yeni şifrenizi yazın
4. **Kaydet** butonuna tıklayın

### ⚠️ Şifreyi Unutursanız
Şifrenizi unutursanız iki seçeneğiniz var:

**Seçenek 1: Tarayıcı Konsolundan Sıfırlama**
1. F12 tuşuna basın (Geliştirici Araçları)
2. Console (Konsol) sekmesine gidin
3. Şu komutu yazın:
```javascript
localStorage.setItem('childTimeSettings', JSON.stringify({...JSON.parse(localStorage.getItem('childTimeSettings')), password: '1234'}))
```
4. Enter'a basın ve sayfayı yenileyin
5. Şifre `1234` olarak sıfırlanacak

**Seçenek 2: Tüm Verileri Sıfırlama**
1. F12 tuşuna basın
2. Console sekmesine gidin
3. Şu komutu yazın:
```javascript
localStorage.clear()
```
4. Sayfayı yenileyin
5. Tüm veriler silinecek ve şifre `1234` olacak

## ⏰ Zaman Limitleri Nasıl Ayarlanır?

1. **⚙️** butonuna tıklayın
2. Şifreyi girin
3. Her kategori için dakika cinsinden süre girin:
   - 🍽️ Yemek Saati: 1-120 dakika
   - 📱 Ekran Saati: 1-120 dakika
   - 🎈 Gezme Saati: 1-120 dakika
4. **Kaydet** butonuna tıklayın

## 📊 Veri Yönetimi

### Verileri Yedekleme
1. **⚙️ Ayarlar** → **📤 Verileri Dışa Aktar**
2. JSON dosyası indirilecek
3. Bu dosyayı güvenli bir yerde saklayın

### Verileri Geri Yükleme
1. **⚙️ Ayarlar** → **📥 Verileri İçe Aktar**
2. Daha önce kaydettiğiniz JSON dosyasını seçin
3. Veriler geri yüklenecek

### Tüm Verileri Silme
1. **⚙️ Ayarlar** → **🗑️ Tüm Verileri Sil**
2. İki kez onay vermeniz gerekecek
3. **DİKKAT**: Bu işlem geri alınamaz!

## 📅 Takvim Nasıl Kullanılır?

1. **📅** butonuna tıklayın
2. Aylar arası geçiş için **◀️** ve **▶️** kullanın
3. Herhangi bir güne tıklayarak o günün detaylarını görün:
   - Kullanılan yemek saati
   - Kullanılan ekran saati
   - Kullanılan gezme saati

### Takvim Göstergeleri
- **✓** (Yeşil) - Tüm zamanlar uygun şekilde kullanıldı
- **⚠️** (Sarı) - Kısmi tamamlanma
- **Gösterge yok** - O gün için veri yok
- **Mor arka plan** - Bugün

## 🎯 Başarı Sistemi

### Seri (Streak) Sayacı
- Üst kısımda **🔥 X gün üst üste!** şeklinde görünür
- Yemek saatini zamanında bitiren ardışık günleri sayar
- Çocuğunuzu motive eder

### Kutlama Animasyonu
- Tüm zamanlar tamamlandığında konfeti animasyonu oynar
- Başarı mesajı gösterilir
- 5 saniye sonra otomatik kapanır

## 🎨 Maskot Karakteri

Maskot, kalan süreye göre ifade değiştirir:
- 😊 **Mutlu** - Çok zaman var
- 😄 **Heyecanlı** - İyi gidiyor
- 😮 **Şaşkın** - Zaman azalıyor
- 😰 **Endişeli** - Zaman neredeyse bitti
- 🎉 **Kutlama** - Tamamlandı!

## 🔊 Ses Efektleri

### Ses Nasıl Kapatılır?
1. **⚙️ Ayarlar** menüsüne gidin
2. "Ses Efektleri" bölümünde düğmeyi kapatın
3. **Kaydet** butonuna tıklayın

### Ses Türleri
- Başlatma sesi (yüksek ton)
- Duraklama sesi (orta ton)
- Uyarı sesi (düşük ton, uzun)
- Kutlama melodisi (4 notadan oluşan mutlu melodi)
- Sıfırlama sesi (kısa bip)

## ⚙️ Önerilen Ayarlar

### 6 Yaş İçin Standart
- Yemek Saati: **30 dakika**
- Ekran Saati: **30 dakika**
- Gezme Saati: **30 dakika**

### Daha Sıkı Kontrol
- Yemek Saati: **20 dakika**
- Ekran Saati: **20 dakika**
- Gezme Saati: **40 dakika**

### Hafta Sonu Modu
- Yemek Saati: **40 dakika**
- Ekran Saati: **45 dakika**
- Gezme Saati: **60 dakika**

## 🎓 Eğitim İpuçları

### Çocuğunuza Nasıl Anlatırsınız?

1. **Görsel Öğrenme**
   - "Bak, yeşil halka yemek sürenin ne kadar kaldığını gösteriyor"
   - "Halka tamamen dolduğunda süren bitiyor"

2. **Zaman Kavramı**
   - "30 dakika, en sevdiğin çizgi filmin süresi kadar"
   - "Saatin küçük kolu biraz hareket edene kadar"

3. **Sonuç-Sebep İlişkisi**
   - "Yemeğini yavaş yersen, ekran süren azalacak"
   - "Hızlı yersen, daha çok oyun oynayabilirsin"

4. **Pozitif Pekiştirme**
   - Seriyi (streak) vurgulayın
   - Başarıları kutlayın
   - Maskotun mutlu olmasını hedef gösterin

## 🔧 Teknik Sorunlar

### Uygulama Açılmıyor
- Tarayıcınızı güncelleyin
- JavaScript'in etkin olduğundan emin olun
- Farklı bir tarayıcı deneyin

### Veriler Kayboldu
- Tarayıcı geçmişini silmediyseniz veriler localStorage'da olmalı
- Yedek dosyanız varsa içe aktarın
- Tarayıcı gizli modda çalışıyorsa veriler kaydedilmez

### Zamanlayıcı Durmuyor
- Sayfayı yenileyin (F5)
- Tarayıcı konsolunda hata var mı kontrol edin
- Gerekirse tüm verileri sıfırlayın

### Mobilde Çalışmıyor
- Modern bir tarayıcı kullanın (Chrome, Safari)
- Tam ekran moduna geçin
- Tarayıcı önbelleğini temizleyin

## 📱 Mobil Kullanım

### Ana Ekrana Ekleme

**iOS (iPhone/iPad):**
1. Safari'de uygulamayı açın
2. Paylaş butonuna (📤) tıklayın
3. "Ana Ekrana Ekle" seçin
4. İsim verin ve "Ekle" deyin

**Android:**
1. Chrome'da uygulamayı açın
2. Menü (⋮) butonuna tıklayın
3. "Ana ekrana ekle" seçin
4. İsim verin ve "Ekle" deyin

### Tablet Kullanımı
- Yatay veya dikey modda mükemmel çalışır
- Büyük dokunmatik hedefler çocuklar için idealdir
- Tablet standı kullanarak masaya koyabilirsiniz

## 🎯 Kullanım Senaryoları

### Sabah Kahvaltısı
1. Çocuk masaya oturduğunda **🍽️ Yemek Saati** başlatın
2. Yemek bittiğinde duraklatın (şifre gerekli)
3. Kalan süreyi kontrol edin

### Ekran Süresi Kontrolü
1. Tablet/TV izlemeye başladığında **📱 Ekran Saati** başlatın
2. Süre bittiğinde otomatik uyarı gelir
3. Gerekirse gezme saatinden kullanılır

### Dışarı Çıkma
1. Parka giderken **🎈 Gezme Saati** başlatın
2. Eve döndüğünüzde duraklatın
3. Kalan süreyi sonraki gün için saklayın

## 📊 İlerleme Takibi

### Haftalık Değerlendirme
1. Her hafta sonu takvimi inceleyin
2. Hangi günler başarılı geçti?
3. Hangi günler zorlandı?
4. Çocuğunuzla konuşun ve hedefler belirleyin

### Aylık Rapor
1. Ayın sonunda tüm günleri gözden geçirin
2. Seri rekoru nedir?
3. En iyi gün hangisiydi?
4. Gelişim var mı?

## 💡 Pro İpuçları

1. **Tutarlı Olun**: Her gün aynı şekilde kullanın
2. **Çocuğu Dahil Edin**: Başlatma butonuna kendisi bassın
3. **Görsel Takip**: Takvimi birlikte inceleyin
4. **Ödüllendirin**: Uzun serileri kutlayın
5. **Esnek Olun**: Özel günlerde limitleri ayarlayın
6. **Yedekleyin**: Düzenli olarak veri yedekleyin
7. **Şifreyi Saklayın**: Şifrenizi güvenli bir yerde tutun

## 🆘 Acil Durum

Eğer uygulama tamamen bozulursa:

```javascript
// Tarayıcı konsoluna yapıştırın (F12)
localStorage.clear();
location.reload();
```

Bu komut tüm verileri siler ve uygulamayı fabrika ayarlarına döndürür.

---

**Sorularınız için**: Bu rehberi referans olarak kullanın veya README.md dosyasına bakın.
