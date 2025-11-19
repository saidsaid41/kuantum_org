-- Sadece siparisler tablosunu oluştur
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın

-- Önce tabloyu foreign key olmadan oluştur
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

-- Eğer foreign key eklemek isterseniz (opsiyonel), aşağıdaki komutları çalıştırın:
-- ALTER TABLE `siparisler` 
-- ADD CONSTRAINT `fk_siparis_musteri` FOREIGN KEY (`musteri_id`) REFERENCES `musteri` (`id`) ON DELETE CASCADE;
-- 
-- ALTER TABLE `siparisler` 
-- ADD CONSTRAINT `fk_siparis_urun` FOREIGN KEY (`urun_id`) REFERENCES `urunler` (`id`) ON DELETE CASCADE;

