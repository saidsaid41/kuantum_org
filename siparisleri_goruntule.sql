-- Siparişleri kimin satın aldığı ve hangi etkinliği aldığını gösteren sorgu
-- XAMPP phpMyAdmin'de eğitim_db veritabanını seçin ve bu SQL'i çalıştırın

-- Tüm siparişleri müşteri ve ürün bilgileriyle birlikte görüntüle
SELECT 
    s.id AS siparis_id,
    s.satin_alma_tarihi,
    s.miktar,
    s.toplam_fiyat,
    -- Müşteri Bilgileri
    m.id AS musteri_id,
    m.isim AS musteri_isim,
    m.soyisim AS musteri_soyisim,
    m.email AS musteri_email,
    m.telefon AS musteri_telefon,
    m.kayit_tarihi AS musteri_kayit_tarihi,
    m.son_satin_alinan_etkinlik,
    m.son_satin_alinan_fiyat,
    m.son_satin_alinan_tarih,
    -- Ürün/Etkinlik Bilgileri
    u.id AS urun_id,
    u.baslik AS etkinlik_adi,
    u.kategori AS etkinlik_kategori,
    u.fiyat AS birim_fiyat,
    u.stok AS kalan_stok
FROM siparisler s
JOIN musteri m ON s.musteri_id = m.id
JOIN urunler u ON s.urun_id = u.id
ORDER BY s.satin_alma_tarihi DESC;

-- Sadece özet bilgiler (daha kısa)
SELECT 
    s.id AS 'Sipariş No',
    CONCAT(m.isim, ' ', m.soyisim) AS 'Müşteri',
    m.email AS 'Email',
    m.telefon AS 'Telefon',
    u.baslik AS 'Etkinlik',
    s.miktar AS 'Adet',
    s.toplam_fiyat AS 'Toplam Fiyat',
    s.satin_alma_tarihi AS 'Satın Alma Tarihi'
FROM siparisler s
JOIN musteri m ON s.musteri_id = m.id
JOIN urunler u ON s.urun_id = u.id
ORDER BY s.satin_alma_tarihi DESC;

-- Belirli bir müşterinin tüm siparişlerini görüntüle
-- (musteri_id yerine istediğiniz müşteri ID'sini yazın)
SELECT 
    s.id AS siparis_id,
    s.satin_alma_tarihi,
    u.baslik AS etkinlik_adi,
    s.miktar,
    s.toplam_fiyat
FROM siparisler s
JOIN urunler u ON s.urun_id = u.id
WHERE s.musteri_id = 1  -- Buraya müşteri ID'sini yazın
ORDER BY s.satin_alma_tarihi DESC;

-- Belirli bir etkinliği satın alan müşterileri görüntüle
-- (urun_id yerine istediğiniz ürün ID'sini yazın)
SELECT 
    s.id AS siparis_id,
    s.satin_alma_tarihi,
    CONCAT(m.isim, ' ', m.soyisim) AS musteri_adi,
    m.email,
    m.telefon,
    s.miktar,
    s.toplam_fiyat
FROM siparisler s
JOIN musteri m ON s.musteri_id = m.id
WHERE s.urun_id = 1  -- Buraya ürün ID'sini yazın
ORDER BY s.satin_alma_tarihi DESC;

-- Müşterilerin son satın aldıkları etkinlikleri görüntüle
SELECT 
    m.id AS musteri_id,
    CONCAT(m.isim, ' ', m.soyisim) AS musteri_adi,
    m.email,
    m.telefon,
    m.son_satin_alinan_etkinlik AS son_etkinlik,
    m.son_satin_alinan_fiyat AS son_fiyat,
    m.son_satin_alinan_tarih AS son_satin_alma_tarihi
FROM musteri m
WHERE m.son_satin_alinan_etkinlik IS NOT NULL
ORDER BY m.son_satin_alinan_tarih DESC;

