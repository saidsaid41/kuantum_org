-- Siparisler tablosunu musteri bilgileriyle birlikte oluştur/güncelle
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın

-- Önce eski siparisler tablosunu sil (DİKKAT: Tüm sipariş kayıtları silinir!)
DROP TABLE IF EXISTS `siparisler`;

-- Yeni siparisler tablosu - musteri bilgileriyle birlikte
CREATE TABLE `siparisler` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  -- Musteri bilgileri (siparisler tablosunda)
  `musteri_isim` VARCHAR(100) NOT NULL,
  `musteri_soyisim` VARCHAR(100) NOT NULL,
  `musteri_telefon` VARCHAR(20) NOT NULL,
  `musteri_email` VARCHAR(100) NOT NULL,
  -- Urun bilgileri
  `urun_id` INT(11) NOT NULL,
  `urun_baslik` VARCHAR(255) NOT NULL,
  `miktar` INT(11) DEFAULT 1,
  `toplam_fiyat` DECIMAL(10,2) DEFAULT 0.00,
  `satin_alma_tarihi` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_urun_id` (`urun_id`),
  KEY `idx_musteri_email` (`musteri_email`),
  KEY `idx_musteri_telefon` (`musteri_telefon`),
  KEY `idx_satin_alma_tarihi` (`satin_alma_tarihi`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tablo yapısını kontrol et
DESCRIBE `siparisler`;

