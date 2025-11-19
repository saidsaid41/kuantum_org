-- Eğitim DB için SQL Tabloları
-- Bu dosyayı XAMPP phpMyAdmin'de çalıştırın veya MySQL komut satırından import edin

-- 1. Musteri tablosu (zaten varsa atlanır)
CREATE TABLE IF NOT EXISTS `musteri` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `isim` VARCHAR(100) NOT NULL,
  `soyisim` VARCHAR(100) NOT NULL,
  `telefon` VARCHAR(20) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `kayit_tarihi` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_telefon` (`telefon`),
  UNIQUE KEY `unique_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Urunler tablosu (zaten varsa atlanır)
-- Not: Bu tabloda stok alanı olmalı
CREATE TABLE IF NOT EXISTS `urunler` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `baslik` VARCHAR(255) NOT NULL,
  `kategori` VARCHAR(50) DEFAULT NULL,
  `fiyat` DECIMAL(10,2) DEFAULT 0.00,
  `stok` INT(11) DEFAULT 0,
  `aciklama` TEXT,
  `resim_url` VARCHAR(500) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Siparisler tablosu (YENİ - satın alma kayıtları için)
CREATE TABLE IF NOT EXISTS `siparisler` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `musteri_id` INT(11) NOT NULL,
  `urun_id` INT(11) NOT NULL,
  `miktar` INT(11) DEFAULT 1,
  `toplam_fiyat` DECIMAL(10,2) DEFAULT 0.00,
  `satin_alma_tarihi` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_musteri` (`musteri_id`),
  KEY `fk_urun` (`urun_id`),
  CONSTRAINT `fk_siparis_musteri` FOREIGN KEY (`musteri_id`) REFERENCES `musteri` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_siparis_urun` FOREIGN KEY (`urun_id`) REFERENCES `urunler` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Örnek veri ekleme (test için - isteğe bağlı)
-- INSERT INTO `urunler` (`baslik`, `kategori`, `fiyat`, `stok`, `aciklama`) VALUES
-- ('Psikoloji Zirvesi 2025', 'Psikoloji', 299.00, 50, 'Psikoloji alanında önemli bir etkinlik'),
-- ('Hukuk ve Adalet Konferansı', 'Hukuk', 349.00, 30, 'Hukuk alanında kapsamlı konferans'),
-- ('Psikiyatri Günleri 2025', 'Psikiyatri', 399.00, 25, 'Psikiyatri uzmanları için özel etkinlik'),
-- ('Eğitim ve Gelişim Sempozyumu', 'Eğitim', 275.00, 40, 'Eğitim alanında gelişim sempozyumu');

