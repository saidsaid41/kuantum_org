const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;

// MySQL Bağlantısı
const mysqlPool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'eğitim_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Satın alma endpointi - Sadece siparisler tablosuna kayıt
app.post('/api/purchase', async (req, res) => {
  console.log('PURCHASE: İstek alındı');
  console.log('PURCHASE: Body:', JSON.stringify(req.body, null, 2));
  
  const { productId, quantity = 1, buyer = {} } = req.body || {};
  const { name, email, phone } = buyer;
  
  console.log('PURCHASE: Parse - productId:', productId, 'quantity:', quantity);
  console.log('PURCHASE: Buyer - name:', name, 'email:', email, 'phone:', phone);
  
  // Validasyon
  if (!productId || quantity <= 0) {
    console.error('PURCHASE HATA: Validasyon - productId veya quantity eksik');
    return res.status(400).json({ error: 'productId ve quantity gerekli (quantity > 0).' });
  }
  
  if (!name || !email || !phone) {
    console.error('PURCHASE HATA: Validasyon - musteri bilgileri eksik');
    return res.status(400).json({ error: 'Müşteri bilgileri eksik: name, email, phone gerekli.' });
  }

  let connection;
  try {
    console.log('PURCHASE: Veritabani baglantisi aliniyor...');
    connection = await mysqlPool.getConnection();
    console.log('PURCHASE: Veritabani baglantisi basarili');
    
    await connection.beginTransaction();
    console.log('PURCHASE: Transaction baslatildi');

    // İsim ve soyisim ayır
    const [isim, ...soyisimParts] = name.split(' ');
    const soyisim = soyisimParts.join(' ') || '';
    console.log('PURCHASE: İsim ayrildi - isim:', isim, 'soyisim:', soyisim);

    // Ürün bilgilerini al
    console.log('PURCHASE: Urun bilgileri aliniyor, productId:', productId);
    const [rows] = await connection.execute('SELECT stok, baslik, fiyat FROM urunler WHERE id = ? FOR UPDATE', [productId]);
    
    if (!rows || rows.length === 0) {
      await connection.rollback();
      console.error('PURCHASE HATA: Urun bulunamadi, productId:', productId);
      return res.status(404).json({ error: 'Ürün bulunamadı.' });
    }
    
    const urun = rows[0];
    console.log('PURCHASE: Urun bulundu - baslik:', urun.baslik, 'stok:', urun.stok, 'fiyat:', urun.fiyat);
    
    if ((urun.stok || 0) < quantity) {
      await connection.rollback();
      console.error('PURCHASE HATA: Yeterli stok yok - mevcut:', urun.stok, 'istenen:', quantity);
      return res.status(409).json({ error: 'Yeterli stok yok.', available: urun.stok });
    }

    // Stok düşür
    console.log('PURCHASE: Stok dusuruluyor...');
    await connection.execute('UPDATE urunler SET stok = stok - ? WHERE id = ?', [quantity, productId]);

    // Toplam fiyat hesapla
    const toplamFiyat = (parseFloat(urun.fiyat) || 0) * quantity;
    console.log('PURCHASE: Toplam fiyat hesaplandi:', toplamFiyat);

    // Sipariş kaydı
    console.log('PURCHASE: Siparis kaydi yapiliyor...');
    const [siparisResult] = await connection.execute(
      `INSERT INTO siparisler (
        musteri_isim, musteri_soyisim, musteri_telefon, musteri_email,
        urun_id, urun_baslik, miktar, toplam_fiyat, satin_alma_tarihi
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [isim || name, soyisim, phone, email, productId, urun.baslik, quantity, toplamFiyat]
    );

    console.log('PURCHASE: Siparis kaydi basarili, ID:', siparisResult.insertId);

    await connection.commit();
    console.log('PURCHASE: Transaction commit edildi');

    // Yeni stok değerini al
    const [afterRows] = await connection.execute('SELECT stok FROM urunler WHERE id = ?', [productId]);
    const remaining = (afterRows && afterRows[0]) ? afterRows[0].stok : null;

    console.log('PURCHASE: Islem tamamlandi, kalan stok:', remaining);

    return res.json({
      success: true,
      message: 'Satın alma başarıyla tamamlandı!',
      siparisId: siparisResult.insertId,
      urun: {
        id: productId,
        baslik: urun.baslik,
        miktar: quantity,
        toplamFiyat: toplamFiyat,
        kalanStok: remaining
      },
      musteri: {
        isim: isim || name,
        soyisim: soyisim,
        email: email,
        phone: phone
      }
    });
  } catch (err) {
    if (connection) {
      try {
        await connection.rollback();
        console.error('PURCHASE HATA: Transaction rollback edildi');
      } catch (rollbackError) {
        console.error('PURCHASE HATA: Rollback hatasi:', rollbackError.message);
      }
    }
    console.error('PURCHASE HATA: Genel hata:', err.message);
    console.error('PURCHASE HATA: Hata kodu:', err.code);
    console.error('PURCHASE HATA: Stack:', err.stack);
    return res.status(500).json({ 
      error: 'Sunucu hatası: ' + (err.message || 'Bilinmeyen hata'),
      detail: err.message,
      code: err.code
    });
  } finally {
    if (connection) {
      try {
        connection.release();
        console.log('PURCHASE: Connection release edildi');
      } catch (releaseError) {
        console.error('PURCHASE HATA: Connection release hatasi:', releaseError.message);
      }
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
  console.log('Purchase endpoint: POST /api/purchase');
});

