-- Foreign key sorunlarını düzelt
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın

-- 1. Önce mevcut foreign key'leri kontrol et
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

-- 2. Eğer foreign key varsa ve sorun yaratıyorsa, kaldır
-- (Önce constraint ismini yukarıdaki sorgudan öğrenin, sonra aşağıdaki komutu çalıştırın)
-- ALTER TABLE `siparisler` DROP FOREIGN KEY `fk_siparis_musteri`;
-- ALTER TABLE `siparisler` DROP FOREIGN KEY `fk_siparis_urun`;

-- 3. Eski sipariş kayıtlarını temizle (isteğe bağlı - dikkatli kullanın!)
-- TRUNCATE TABLE `siparisler`;

-- 4. Foreign key'leri yeniden eklemek isterseniz (opsiyonel):
-- ALTER TABLE `siparisler` 
-- ADD CONSTRAINT `fk_siparis_musteri` FOREIGN KEY (`musteri_id`) REFERENCES `musteri` (`id`) ON DELETE CASCADE;
-- 
-- ALTER TABLE `siparisler` 
-- ADD CONSTRAINT `fk_siparis_urun` FOREIGN KEY (`urun_id`) REFERENCES `urunler` (`id`) ON DELETE CASCADE;

