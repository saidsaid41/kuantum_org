-- Siparişleri görüntüle (musteri bilgileriyle birlikte)
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın

-- Tüm siparişleri görüntüle
SELECT 
    id AS 'Sipariş No',
    CONCAT(musteri_isim, ' ', musteri_soyisim) AS 'Müşteri Adı',
    musteri_telefon AS 'Telefon',
    musteri_email AS 'Email',
    urun_baslik AS 'Etkinlik Adı',
    miktar AS 'Adet',
    toplam_fiyat AS 'Toplam Fiyat',
    satin_alma_tarihi AS 'Satın Alma Tarihi'
FROM siparisler
ORDER BY satin_alma_tarihi DESC;

-- Belirli bir müşterinin siparişlerini görüntüle (email ile)
SELECT 
    id AS 'Sipariş No',
    urun_baslik AS 'Etkinlik Adı',
    miktar AS 'Adet',
    toplam_fiyat AS 'Toplam Fiyat',
    satin_alma_tarihi AS 'Satın Alma Tarihi'
FROM siparisler
WHERE musteri_email = 'saiddemiral41@gmail.com'  -- Buraya email yazın
ORDER BY satin_alma_tarihi DESC;

-- Belirli bir müşterinin siparişlerini görüntüle (telefon ile)
SELECT 
    id AS 'Sipariş No',
    urun_baslik AS 'Etkinlik Adı',
    miktar AS 'Adet',
    toplam_fiyat AS 'Toplam Fiyat',
    satin_alma_tarihi AS 'Satın Alma Tarihi'
FROM siparisler
WHERE musteri_telefon = '05516841700'  -- Buraya telefon yazın
ORDER BY satin_alma_tarihi DESC;

-- Belirli bir etkinliği satın alan müşterileri görüntüle
SELECT 
    id AS 'Sipariş No',
    CONCAT(musteri_isim, ' ', musteri_soyisim) AS 'Müşteri Adı',
    musteri_email AS 'Email',
    musteri_telefon AS 'Telefon',
    miktar AS 'Adet',
    toplam_fiyat AS 'Toplam Fiyat',
    satin_alma_tarihi AS 'Satın Alma Tarihi'
FROM siparisler
WHERE urun_id = 1  -- Buraya ürün ID'sini yazın
ORDER BY satin_alma_tarihi DESC;

-- Özet istatistikler
SELECT 
    COUNT(*) AS 'Toplam Sipariş',
    COUNT(DISTINCT musteri_email) AS 'Toplam Müşteri',
    SUM(toplam_fiyat) AS 'Toplam Gelir',
    SUM(miktar) AS 'Toplam Adet'
FROM siparisler;

