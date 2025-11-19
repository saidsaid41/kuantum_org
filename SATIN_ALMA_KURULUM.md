# Satın Alma Sistemi Kurulum Rehberi

## ✅ Tamamlanan İşlemler

1. **SQL Tabloları**: `database_setup.sql` dosyası oluşturuldu
2. **Backend API**: `/api/purchase` endpoint'i güncellendi
3. **Frontend**: Tüm kartlara `data-product-id` eklendi
4. **Satın Alma Akışı**: Tam entegrasyon tamamlandı

## 📋 Yapılması Gerekenler

### 1. Veritabanı Kurulumu

XAMPP phpMyAdmin'de `eğitim_db` veritabanınızı seçin ve `database_setup.sql` dosyasını çalıştırın:

```sql
-- Bu dosyayı phpMyAdmin'de SQL sekmesinden çalıştırın
-- Veya MySQL komut satırından: mysql -u root -p eğitim_db < database_setup.sql
```

**ÖNEMLİ**: `siparisler` tablosu oluşturulacak. Eğer zaten varsa hata verebilir, o zaman `CREATE TABLE IF NOT EXISTS` kullanılacak.

### 2. Ürün ID'lerini Eşleştirme

Web sitesindeki kartların `data-product-id` değerleri ile veritabanınızdaki `urunler` tablosundaki `id` değerlerinin eşleşmesi gerekiyor:

- **index.html**: Kartlar 1, 2, 3, 4 ID'lerine sahip
- **events.html**: Kartlar 1-12 ID'lerine sahip

Veritabanınızda `urunler` tablosuna ürünlerinizi eklerken bu ID'leri kullanın veya web sitesindeki ID'leri veritabanınızdaki ID'lere göre güncelleyin.

**Örnek Ürün Ekleme:**
```sql
INSERT INTO urunler (baslik, kategori, fiyat, stok) VALUES
('Psikoloji Zirvesi 2025', 'Psikoloji', 299.00, 50),
('Hukuk ve Adalet Konferansı', 'Hukuk', 349.00, 30),
('Psikiyatri Günleri 2025', 'Psikiyatri', 399.00, 25),
('Eğitim ve Gelişim Sempozyumu', 'Eğitim', 275.00, 40);
```

### 3. Backend Sunucusunu Başlatma

```bash
node server.js
```

Sunucu `http://localhost:3000` adresinde çalışacak.

## 🔄 Satın Alma Akışı

1. Kullanıcı bir etkinlik kartına tıklar → "Detayları Gör"
2. Modal açılır → "Satın Al" butonuna tıklar
3. Checkout modal açılır → Müşteri bilgileri girilir (Ad Soyad, Email, Telefon)
4. "Ödemeye Geç" butonuna tıklanır
5. Payment modal açılır → Kart bilgileri girilir
6. "Ödemeyi Tamamla" butonuna tıklanır
7. Backend'e istek gönderilir:
   - Müşteri `musteri` tablosuna kaydedilir (yoksa eklenir, varsa güncellenir)
   - Ürün stokundan düşülür
   - Sipariş `siparisler` tablosuna kaydedilir
8. Başarı mesajı ekranda gösterilir:
   - Müşteri adı
   - Ürün adı
   - Miktar
   - Toplam fiyat
   - Kalan stok
   - Sipariş numarası

## 📊 Veritabanı Yapısı

### `musteri` Tablosu
- `id` (AUTO_INCREMENT)
- `isim`
- `soyisim`
- `telefon` (UNIQUE)
- `email` (UNIQUE)
- `kayit_tarihi` (DATETIME, otomatik)

### `urunler` Tablosu
- `id` (AUTO_INCREMENT)
- `baslik`
- `kategori`
- `fiyat` (DECIMAL)
- `stok` (INT)
- `aciklama` (TEXT, opsiyonel)
- `resim_url` (VARCHAR, opsiyonel)

### `siparisler` Tablosu (YENİ)
- `id` (AUTO_INCREMENT)
- `musteri_id` (FK → musteri.id)
- `urun_id` (FK → urunler.id)
- `miktar` (INT)
- `toplam_fiyat` (DECIMAL)
- `satin_alma_tarihi` (DATETIME, otomatik)

## 🔍 Siparişleri Görüntüleme

Siparişleri görmek için SQL sorgusu:

```sql
SELECT 
    s.id AS siparis_id,
    s.satin_alma_tarihi,
    m.isim,
    m.soyisim,
    m.email,
    m.telefon,
    u.baslik AS urun_adi,
    s.miktar,
    s.toplam_fiyat
FROM siparisler s
JOIN musteri m ON s.musteri_id = m.id
JOIN urunler u ON s.urun_id = u.id
ORDER BY s.satin_alma_tarihi DESC;
```

## ⚠️ Önemli Notlar

1. **Ürün ID Eşleştirmesi**: Web sitesindeki `data-product-id` değerleri ile veritabanındaki `urunler.id` değerleri eşleşmeli.

2. **Stok Kontrolü**: Satın alma sırasında stok kontrolü yapılır. Yeterli stok yoksa hata mesajı gösterilir.

3. **Müşteri Kaydı**: Aynı telefon veya email ile kayıtlı müşteri varsa, yeni kayıt oluşturulmaz, mevcut müşteri ID'si kullanılır.

4. **Tarih Formatı**: `kayit_tarihi` ve `satin_alma_tarihi` alanları MySQL'in `NOW()` fonksiyonu ile otomatik olarak "Gün Ay Yıl Saat:Dakika:Saniye" formatında kaydedilir.

## 🐛 Sorun Giderme

- **"Ürün bulunamadı" hatası**: Veritabanında ürün ID'si yok veya eşleşmiyor
- **"Yeterli stok yok" hatası**: Ürünün stok değeri yetersiz
- **"Müşteri kaydı yapılamadı" hatası**: Veritabanı bağlantı sorunu veya tablo yapısı hatalı

## 📝 Test Etme

1. Bir etkinlik kartına tıklayın
2. "Satın Al" butonuna tıklayın
3. Checkout formunu doldurun
4. "Ödemeye Geç" → "Ödemeyi Tamamla"
5. Başarı mesajını kontrol edin
6. Veritabanında `siparisler` ve `musteri` tablolarını kontrol edin

