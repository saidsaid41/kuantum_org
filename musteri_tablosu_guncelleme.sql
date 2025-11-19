-- Musteri tablosuna fiyat ve etkinlik ismi alanları ekle
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın

-- Önce alanların var olup olmadığını kontrol et ve ekle
-- MySQL'de IF NOT EXISTS çalışmaz, bu yüzden önce kontrol edip sonra ekliyoruz

-- Alan 1: son_satin_alinan_etkinlik
SET @dbname = DATABASE();
SET @tablename = 'musteri';
SET @columnname = 'son_satin_alinan_etkinlik';
SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname)
  ) > 0,
  'SELECT 1',
  CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname, ' VARCHAR(255) DEFAULT NULL')
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- Alan 2: son_satin_alinan_fiyat
SET @columnname = 'son_satin_alinan_fiyat';
SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname)
  ) > 0,
  'SELECT 1',
  CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname, ' DECIMAL(10,2) DEFAULT NULL')
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- Alan 3: son_satin_alinan_tarih
SET @columnname = 'son_satin_alinan_tarih';
SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname)
  ) > 0,
  'SELECT 1',
  CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname, ' DATETIME DEFAULT NULL')
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- BASIT VERSİYON (Eğer yukarıdaki çalışmazsa, bu komutları tek tek çalıştırın):
-- ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_etkinlik` VARCHAR(255) DEFAULT NULL;
-- ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_fiyat` DECIMAL(10,2) DEFAULT NULL;
-- ALTER TABLE `musteri` ADD COLUMN `son_satin_alinan_tarih` DATETIME DEFAULT NULL;

