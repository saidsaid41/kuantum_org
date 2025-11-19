-- Önce mevcut alanları kontrol et
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu sorguyu çalıştırın

SELECT 
  COLUMN_NAME AS 'Alan Adı',
  DATA_TYPE AS 'Veri Tipi',
  IS_NULLABLE AS 'Null Olabilir'
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'eğitim_db' 
AND TABLE_NAME = 'musteri' 
AND COLUMN_NAME LIKE 'son_%';

-- Eğer yukarıdaki sorgu sonuç döndürmezse, alanlar yok demektir
-- O zaman aşağıdaki komutları çalıştırın:

-- ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_etkinlik` VARCHAR(255) DEFAULT NULL;
-- ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_fiyat` DECIMAL(10,2) DEFAULT NULL;
-- ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_tarih` DATETIME DEFAULT NULL;

