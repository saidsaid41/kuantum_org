# ✅ Eğitim_DB Bağlantı Kontrol Listesi

## 🔌 Veritabanı Bağlantısı
- ✅ **server.js**: `eğitim_db` veritabanına bağlı (satır 23)
- ✅ **Bağlantı ayarları**: localhost, root, şifre yok (varsayılan XAMPP)

## 📊 Veritabanı Tabloları

### 1. `musteri` Tablosu
- ✅ **Kod**: Backend'te kullanılıyor
- ✅ **Alanlar**: id, isim, soyisim, telefon, email, kayit_tarihi
- ⚠️ **Kontrol**: Veritabanınızda bu tablo var mı?

### 2. `urunler` Tablosu  
- ✅ **Kod**: Backend'te kullanılıyor
- ✅ **Alanlar**: id, baslik, kategori, fiyat, stok, aciklama, resim_url
- ⚠️ **Kontrol**: Veritabanınızda bu tablo var mı?
- ⚠️ **ÖNEMLİ**: `stok` alanı var mı? (Satın alma için gerekli)
- ⚠️ **ÖNEMLİ**: `fiyat` alanı var mı? (Fiyat hesaplama için gerekli)

### 3. `siparisler` Tablosu
- ✅ **Kod**: Backend'te kullanılıyor
- ⚠️ **Kontrol**: Bu tabloyu oluşturdunuz mu? (`siparisler_tablosu.sql` dosyasını çalıştırdınız mı?)
- ✅ **Alanlar**: id, musteri_id, urun_id, miktar, toplam_fiyat, satin_alma_tarihi

## 🛒 Satın Alma Sistemi

### Backend (server.js)
- ✅ `/api/purchase` endpoint'i var
- ✅ Müşteri kaydı yapıyor
- ✅ Stok düşürüyor
- ✅ Sipariş kaydı yapıyor
- ✅ Tarih otomatik kaydediliyor (NOW())

### Frontend
- ✅ Kartlara `data-product-id` eklendi (index.html: 1-4, events.html: 1-12)
- ✅ Checkout modal'dan bilgiler alınıyor
- ✅ Payment modal'dan satın alma yapılıyor
- ✅ Başarı mesajı gösteriliyor

## ⚠️ YAPILMASI GEREKENLER

### 1. Siparisler Tablosunu Oluşturun
```sql
-- siparisler_tablosu.sql dosyasını çalıştırın
CREATE TABLE IF NOT EXISTS `siparisler` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `musteri_id` INT(11) NOT NULL,
  `urun_id` INT(11) NOT NULL,
  `miktar` INT(11) DEFAULT 1,
  `toplam_fiyat` DECIMAL(10,2) DEFAULT 0.00,
  `satin_alma_tarihi` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_musteri` (`musteri_id`),
  KEY `fk_urun` (`urun_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 2. Urunler Tablosunda Stok ve Fiyat Kontrolü
Veritabanınızda `urunler` tablosunda şu alanların olduğundan emin olun:
- `stok` (INT) - Stok sayısı
- `fiyat` (DECIMAL) - Ürün fiyatı
- `baslik` (VARCHAR) - Ürün adı

Eğer yoksa ekleyin:
```sql
ALTER TABLE `urunler` 
ADD COLUMN IF NOT EXISTS `stok` INT(11) DEFAULT 0,
ADD COLUMN IF NOT EXISTS `fiyat` DECIMAL(10,2) DEFAULT 0.00;
```

### 3. Ürün ID Eşleştirmesi
Web sitesindeki kartların `data-product-id` değerleri ile veritabanınızdaki `urunler.id` değerlerinin eşleşmesi gerekiyor.

**Kontrol için:**
```sql
-- Veritabanınızdaki ürünleri kontrol edin
SELECT id, baslik, fiyat, stok FROM urunler;
```

**Eşleştirme:**
- index.html kart 1 → urunler.id = 1
- index.html kart 2 → urunler.id = 2
- index.html kart 3 → urunler.id = 3
- index.html kart 4 → urunler.id = 4
- events.html kart 1-12 → urunler.id = 1-12

### 4. Test Ürünleri Ekleme (Opsiyonel)
Eğer veritabanınızda ürün yoksa:
```sql
INSERT INTO urunler (baslik, kategori, fiyat, stok) VALUES
('Psikoloji Zirvesi 2025', 'Psikoloji', 299.00, 50),
('Hukuk ve Adalet Konferansı', 'Hukuk', 349.00, 30),
('Psikiyatri Günleri 2025', 'Psikiyatri', 399.00, 25),
('Eğitim ve Gelişim Sempozyumu', 'Eğitim', 275.00, 40);
```

## 🧪 Test Etme

1. **Backend'i başlatın:**
   ```bash
   node server.js
   ```

2. **Web sitesini açın:**
   - http://localhost:3000

3. **Satın alma testi:**
   - Bir etkinlik kartına tıklayın
   - "Detayları Gör" → "Satın Al"
   - Checkout formunu doldurun
   - "Ödemeye Geç" → "Ödemeyi Tamamla"
   - Başarı mesajını kontrol edin

4. **Veritabanını kontrol edin:**
   ```sql
   -- Siparişleri görüntüle
   SELECT * FROM siparisler ORDER BY satin_alma_tarihi DESC;
   
   -- Müşterileri görüntüle
   SELECT * FROM musteri ORDER BY kayit_tarihi DESC;
   
   -- Ürün stoklarını kontrol et
   SELECT id, baslik, stok FROM urunler;
   ```

## ❌ Olası Hatalar ve Çözümleri

1. **"Ürün bulunamadı"**
   - Çözüm: Veritabanında ürün ID'si yok veya eşleşmiyor

2. **"Yeterli stok yok"**
   - Çözüm: Ürünün stok değeri yetersiz

3. **"Sipariş kaydı yapılamadı"**
   - Çözüm: `siparisler` tablosu oluşturulmamış

4. **"Müşteri kaydı yapılamadı"**
   - Çözüm: `musteri` tablosu yok veya alan isimleri farklı

5. **Veritabanı bağlantı hatası**
   - Çözüm: XAMPP MySQL servisinin çalıştığından emin olun

