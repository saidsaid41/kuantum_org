# Test Rehberi - Müşteri Tablosu Güncelleme

## ✅ Durum
Alanlar zaten eklenmiş görünüyor (Duplicate column name hatası alıyorsunuz).

## 🔍 Kontrol Adımları

### 1. Alanların Var Olduğunu Kontrol Edin
phpMyAdmin'de şu sorguyu çalıştırın:
```sql
SELECT COLUMN_NAME 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'eğitim_db' 
AND TABLE_NAME = 'musteri' 
AND COLUMN_NAME LIKE 'son_%';
```

Eğer 3 sonuç görürseniz (son_satin_alinan_etkinlik, son_satin_alinan_fiyat, son_satin_alinan_tarih), alanlar zaten var demektir.

### 2. Backend Sunucusunu Yeniden Başlatın
```bash
node server.js
```

### 3. Yeni Bir Satın Alma Yapın
- Bir etkinlik kartına tıklayın
- "Detayları Gör" → "Satın Al"
- Bilgileri doldurun
- "Ödemeyi Tamamla"

### 4. Backend Konsolunu Kontrol Edin
Şu mesajı görmelisiniz:
```
✅ Müşteri tablosu güncellendi: { musteriId: X, etkinlik: '...', fiyat: ... }
```

Eğer şu mesajı görürseniz:
```
⚠️ Müşteri tablosunda gerekli alanlar yok!
```
O zaman alanlar gerçekten yok demektir.

### 5. Veritabanını Kontrol Edin
```sql
SELECT id, isim, soyisim, son_satin_alinan_etkinlik, son_satin_alinan_fiyat, son_satin_alinan_tarih 
FROM musteri 
WHERE son_satin_alinan_etkinlik IS NOT NULL;
```

## 🔧 Sorun Giderme

### Eğer Alanlar Yoksa
`musteri_alanlari_kontrol_ve_ekle.sql` dosyasını çalıştırın - bu dosya sadece yoksa ekler.

### Eğer Alanlar Varsa Ama Veri Eklenmiyorsa
1. Backend konsolundaki hata mesajlarını kontrol edin
2. Veritabanı bağlantısını kontrol edin
3. `musteri` tablosunun yapısını kontrol edin: `DESCRIBE musteri;`

