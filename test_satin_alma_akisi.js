// Satın alma akışını test et - musteri tablosuna veri gidiyor mu kontrol et
// node test_satin_alma_akisi.js ile çalıştırın

const mysql = require('mysql2/promise');

async function testSatinAlmaAkisi() {
  console.log('Satın alma akışı test ediliyor...\n');

  let connection;
  try {
    connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'eğitim_db'
    });

    console.log('Veritabani baglantisi basarili!\n');

    // 1. Musteri tablosu yapısını kontrol et
    console.log('1. MUSTERI TABLOSU YAPISI:');
    console.log('='.repeat(50));
    const [columns] = await connection.execute('DESCRIBE musteri');
    const columnNames = columns.map(col => col.Field);
    console.table(columns);
    
    // Gerekli alanları kontrol et
    const gerekliAlanlar = [
      'id', 'isim', 'soyisim', 'telefon', 'email', 'kayit_tarihi',
      'son_satin_alinan_etkinlik', 'son_satin_alinan_fiyat', 'son_satin_alinan_tarih'
    ];
    
    const eksikAlanlar = gerekliAlanlar.filter(alan => !columnNames.includes(alan));
    if (eksikAlanlar.length > 0) {
      console.error('\nHATA: Eksik alanlar:', eksikAlanlar.join(', '));
      console.error('Lutfen musteri_tablosu_yeni.sql dosyasini calistirin!\n');
      return;
    } else {
      console.log('\nTum gerekli alanlar mevcut!\n');
    }

    // 2. Urunler tablosunu kontrol et
    console.log('2. URUNLER TABLOSU KONTROLU:');
    console.log('='.repeat(50));
    const [urunler] = await connection.execute('SELECT id, baslik, fiyat, stok FROM urunler LIMIT 5');
    if (urunler.length === 0) {
      console.warn('UYARI: Urunler tablosu bos! Test icin en az 1 urun olmali.\n');
    } else {
      console.table(urunler);
      console.log('\n');
    }

    // 3. Mevcut musteri kayıtlarını kontrol et
    console.log('3. MEVCUT MUSTERI KAYITLARI:');
    console.log('='.repeat(50));
    const [musteriler] = await connection.execute(
      'SELECT id, isim, soyisim, telefon, email, kayit_tarihi, son_satin_alinan_etkinlik, son_satin_alinan_fiyat, son_satin_alinan_tarih FROM musteri ORDER BY kayit_tarihi DESC LIMIT 5'
    );
    if (musteriler.length === 0) {
      console.log('Henuz musteri kaydi yok.\n');
    } else {
      console.table(musteriler);
      console.log('\n');
    }

    // 4. Siparisler tablosunu kontrol et
    console.log('4. SIPARISLER TABLOSU:');
    console.log('='.repeat(50));
    const [siparisler] = await connection.execute(
      `SELECT s.id, s.musteri_id, m.isim, m.soyisim, u.baslik as urun_adi, 
       s.miktar, s.toplam_fiyat, s.satin_alma_tarihi
       FROM siparisler s
       LEFT JOIN musteri m ON s.musteri_id = m.id
       LEFT JOIN urunler u ON s.urun_id = u.id
       ORDER BY s.satin_alma_tarihi DESC LIMIT 5`
    );
    if (siparisler.length === 0) {
      console.log('Henuz siparis kaydi yok.\n');
    } else {
      console.table(siparisler);
      console.log('\n');
    }

    // 5. Musteri ve siparis ilişkisini kontrol et
    console.log('5. MUSTERI-SIPARIS ILISKISI:');
    console.log('='.repeat(50));
    const [iliskiler] = await connection.execute(
      `SELECT 
        m.id as musteri_id,
        m.isim,
        m.soyisim,
        m.son_satin_alinan_etkinlik,
        m.son_satin_alinan_fiyat,
        m.son_satin_alinan_tarih,
        COUNT(s.id) as toplam_siparis,
        SUM(s.toplam_fiyat) as toplam_harcama
       FROM musteri m
       LEFT JOIN siparisler s ON m.id = s.musteri_id
       GROUP BY m.id
       ORDER BY m.kayit_tarihi DESC
       LIMIT 5`
    );
    if (iliskiler.length === 0) {
      console.log('Henuz musteri-siparis iliskisi yok.\n');
    } else {
      console.table(iliskiler);
      console.log('\n');
    }

    // 6. Sonuç özeti
    console.log('6. OZET:');
    console.log('='.repeat(50));
    console.log('Musteri tablosu yapisi: TAMAM');
    console.log('Gerekli alanlar: TAMAM');
    console.log('Urunler tablosu:', urunler.length > 0 ? 'DOLU' : 'BOS');
    console.log('Musteri kayitlari:', musteriler.length);
    console.log('Siparis kayitlari:', siparisler.length);
    console.log('\n');

    // 7. Test önerisi
    if (urunler.length > 0) {
      console.log('TEST ICIN:');
      console.log('1. Backend sunucusunu baslatin: node server.js');
      console.log('2. Web sitesinden bir urun satin alin');
      console.log('3. Bu scripti tekrar calistirip sonuclari kontrol edin');
      console.log('4. Musteri tablosunda son_satin_alinan_* alanlarinin dolu oldugunu kontrol edin\n');
    }

  } catch (error) {
    console.error('HATA:', error.message);
    console.error('Hata kodu:', error.code);
    if (error.code === 'ER_NO_SUCH_TABLE') {
      console.error('\nLutfen musteri_tablosu_yeni.sql dosyasini calistirin!');
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

testSatinAlmaAkisi();

