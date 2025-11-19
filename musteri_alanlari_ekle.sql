-- Musteri tablosuna alanları ekle (BASIT VERSİYON)
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu komutları TEK TEK çalıştırın

-- 1. Etkinlik adı alanı
ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_etkinlik` VARCHAR(255) DEFAULT NULL;

-- 2. Fiyat alanı
ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_fiyat` DECIMAL(10,2) DEFAULT NULL;

-- 3. Tarih alanı
ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_tarih` DATETIME DEFAULT NULL;

