-- Foreign key kısıtlarını kontrol et ve gerekirse kaldır
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın

-- 1. Mevcut foreign key'leri kontrol et
SELECT 
    CONSTRAINT_NAME,
    TABLE_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'eğitim_db'
AND TABLE_NAME = 'siparisler'
AND REFERENCED_TABLE_NAME IS NOT NULL;

-- 2. Eğer foreign key varsa ve sorun yaratıyorsa, kaldırmak için:
-- ALTER TABLE `siparisler` DROP FOREIGN KEY `fk_siparis_musteri`;
-- ALTER TABLE `siparisler` DROP FOREIGN KEY `fk_siparis_urun`;

-- 3. Foreign key'leri yeniden eklemek için (opsiyonel):
-- ALTER TABLE `siparisler` 
-- ADD CONSTRAINT `fk_siparis_musteri` FOREIGN KEY (`musteri_id`) REFERENCES `musteri` (`id`) ON DELETE CASCADE;
-- 
-- ALTER TABLE `siparisler` 
-- ADD CONSTRAINT `fk_siparis_urun` FOREIGN KEY (`urun_id`) REFERENCES `urunler` (`id`) ON DELETE CASCADE;

