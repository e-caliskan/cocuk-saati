# Değişiklik Günlüğü (Changelog)

## Versiyon 1.1 - 24 Ekim 2025

### 🔒 Güvenlik Özellikleri
- **Şifre koruması eklendi**: Ayarlar, duraklat ve sıfırla işlemleri için şifre gerekiyor
- **Varsayılan şifre**: `1234`
- **Özelleştirilebilir şifre**: Ayarlar menüsünden şifre değiştirilebilir
- Çocukların zamanlayıcıları durdurmalarını veya sıfırlamalarını engeller

### 🐛 Hata Düzeltmeleri
- Reset (sıfırla) butonları artık düzgün çalışıyor
- Şifre koruması eklendi ancak otomatik işlemler (yeni gün sıfırlama) etkilenmiyor

### 📝 Şifre Korumalı İşlemler
1. **⏸️ Duraklat butonu** - Şifre gerektirir
2. **🔄 Sıfırla butonu** - Şifre gerektirir
3. **⚙️ Ayarlar menüsü** - Şifre gerektirir

### 💡 Kullanım Notları
- Başlatma (▶️ BAŞLA) butonu şifre gerektirmez
- Otomatik kademeli geçişler (cascade) şifre gerektirmez
- Yeni gün otomatik sıfırlaması şifre gerektirmez
- Şifreyi unutursanız, tarayıcı localStorage'ını temizlemeniz gerekir

---

## Versiyon 1.0 - 24 Ekim 2025

### ✨ İlk Sürüm Özellikleri

#### 🕐 Üç Zaman Kategorisi
- 🍽️ Yemek Saati (30 dakika)
- 📱 Ekran Saati (30 dakika)
- 🎈 Gezme Saati (30 dakika)

#### ⏰ Kademeli Zaman Sistemi
- Yemek saati bittiğinde otomatik olarak ekran saatine geçer
- Ekran saati bittiğinde gezme saatine geçer
- Görsel uyarılar ve animasyonlar

#### 🎨 Çocuk Dostu Tasarım
- Renkli ve eğlenceli arayüz
- Büyük, dokunmatik düğmeler
- Animasyonlu maskot karakteri
- Dairesel ilerleme halkaları

#### 📅 Takvim Sistemi
- Aylık görünüm
- Günlük özet göstergeleri
- Geçmiş günlerin detaylı görüntülenmesi

#### 💾 Veri Kalıcılığı
- localStorage ile otomatik kaydetme
- Her 5 saniyede bir kayıt
- Veri dışa/içe aktarma
- Sınırsız geçmiş veri saklama

#### 🎯 Başarı Sistemi
- Ardışık gün sayacı
- Konfeti kutlaması
- Teşvik edici mesajlar

#### 📱 Responsive Tasarım
- Mobil öncelikli
- Tablet ve telefon uyumlu
- Dokunmatik optimizasyonlu

#### 🔊 Ses Efektleri
- Başlat/duraklat sesleri
- Uyarı sesleri
- Kutlama melodisi
- Açma/kapama seçeneği
