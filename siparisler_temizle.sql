-- Eski sipariş kayıtlarını temizle (isteğe bağlı)
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın
-- DİKKAT: Bu komut tüm sipariş kayıtlarını siler!

-- Önce siparişleri kontrol et
SELECT COUNT(*) as toplam_siparis FROM siparisler;

-- Eğer temizlemek istiyorsanız, aşağıdaki komutu çalıştırın:
-- TRUNCATE TABLE siparisler;

-- Veya sadece musteri_id olmayan siparişleri silmek için:
-- DELETE FROM siparisler WHERE musteri_id NOT IN (SELECT id FROM musteri);

