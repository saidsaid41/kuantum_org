-- Musteri tablosuna alanları ekle (GÜVENLİ VERSİYON - Sadece yoksa ekler)
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu komutları çalıştırın

-- 1. Etkinlik adı alanı (yoksa ekle)
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'eğitim_db' 
  AND TABLE_NAME = 'musteri' 
  AND COLUMN_NAME = 'son_satin_alinan_etkinlik');

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_etkinlik` VARCHAR(255) DEFAULT NULL',
  'SELECT "Alan zaten var: son_satin_alinan_etkinlik" AS mesaj');

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 2. Fiyat alanı (yoksa ekle)
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'eğitim_db' 
  AND TABLE_NAME = 'musteri' 
  AND COLUMN_NAME = 'son_satin_alinan_fiyat');

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_fiyat` DECIMAL(10,2) DEFAULT NULL',
  'SELECT "Alan zaten var: son_satin_alinan_fiyat" AS mesaj');

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 3. Tarih alanı (yoksa ekle)
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'eğitim_db' 
  AND TABLE_NAME = 'musteri' 
  AND COLUMN_NAME = 'son_satin_alinan_tarih');

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_tarih` DATETIME DEFAULT NULL',
  'SELECT "Alan zaten var: son_satin_alinan_tarih" AS mesaj');

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Kontrol: Alanların var olup olmadığını kontrol et
SELECT 
  COLUMN_NAME AS 'Alan Adı',
  DATA_TYPE AS 'Veri Tipi',
  IS_NULLABLE AS 'Null Olabilir'
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'eğitim_db' 
AND TABLE_NAME = 'musteri' 
AND COLUMN_NAME LIKE 'son_%';

