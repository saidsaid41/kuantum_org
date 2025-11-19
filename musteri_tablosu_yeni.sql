-- Musteri tablosunu sıfırdan oluştur
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın
-- ÖNCE ESKİ TABLOYU SİLMEK İÇİN: DROP TABLE IF EXISTS `musteri`;

-- Yeni musteri tablosu (tüm alanlarla birlikte)
CREATE TABLE IF NOT EXISTS `musteri` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `isim` VARCHAR(100) NOT NULL,
  `soyisim` VARCHAR(100) NOT NULL,
  `telefon` VARCHAR(20) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `kayit_tarihi` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `son_satin_alinan_etkinlik` VARCHAR(255) DEFAULT NULL,
  `son_satin_alinan_fiyat` DECIMAL(10,2) DEFAULT NULL,
  `son_satin_alinan_tarih` DATETIME DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_telefon` (`telefon`),
  UNIQUE KEY `unique_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tablo yapısını kontrol et
DESCRIBE `musteri`;

