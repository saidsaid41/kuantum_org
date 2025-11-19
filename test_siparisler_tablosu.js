// Siparisler tablosunu test et
// node test_siparisler_tablosu.js ile çalıştırın

const mysql = require('mysql2/promise');

async function testSiparislerTablosu() {
  console.log('Siparisler tablosu test ediliyor...\n');

  let connection;
  try {
    connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'eğitim_db'
    });

    console.log('Veritabani baglantisi basarili!\n');

    // 1. Siparisler tablosu yapısını kontrol et
    console.log('1. SIPARISLER TABLOSU YAPISI:');
    console.log('='.repeat(50));
    try {
      const [columns] = await connection.execute('DESCRIBE siparisler');
      console.table(columns);
      
      const columnNames = columns.map(col => col.Field);
      const gerekliAlanlar = [
        'id', 'musteri_isim', 'musteri_soyisim', 'musteri_telefon', 'musteri_email',
        'urun_id', 'urun_baslik', 'miktar', 'toplam_fiyat', 'satin_alma_tarihi'
      ];
      
      const eksikAlanlar = gerekliAlanlar.filter(alan => !columnNames.includes(alan));
      if (eksikAlanlar.length > 0) {
        console.error('\nHATA: Eksik alanlar:', eksikAlanlar.join(', '));
        console.error('Lutfen siparisler_tablosu_guncel.sql dosyasini calistirin!\n');
        return;
      } else {
        console.log('\nTum gerekli alanlar mevcut!\n');
      }
    } catch (error) {
      if (error.code === 'ER_NO_SUCH_TABLE') {
        console.error('HATA: Siparisler tablosu bulunamadi!');
        console.error('Lutfen siparisler_tablosu_guncel.sql dosyasini calistirin!\n');
        return;
      } else {
        throw error;
      }
    }

    // 2. Test kaydı ekle
    console.log('2. TEST KAYDI EKLEME:');
    console.log('='.repeat(50));
    try {
      const [result] = await connection.execute(
        `INSERT INTO siparisler (
          musteri_isim, musteri_soyisim, musteri_telefon, musteri_email,
          urun_id, urun_baslik, miktar, toplam_fiyat, satin_alma_tarihi
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
        ['Test', 'Kullanici', '05551234567', 'test@test.com', 1, 'Test Etkinlik', 1, 299.00]
      );
      console.log('Test kaydi eklendi, ID:', result.insertId);
      
      // Test kaydını kontrol et
      const [testKayit] = await connection.execute('SELECT * FROM siparisler WHERE id = ?', [result.insertId]);
      console.log('\nTest kaydi:');
      console.table(testKayit);
      
      // Test kaydını sil
      await connection.execute('DELETE FROM siparisler WHERE id = ?', [result.insertId]);
      console.log('\nTest kaydi silindi.\n');
    } catch (error) {
      console.error('HATA: Test kaydi eklenemedi:', error.message);
      console.error('Hata kodu:', error.code);
      return;
    }

    // 3. Mevcut siparişleri kontrol et
    console.log('3. MEVCUT SIPARISLER:');
    console.log('='.repeat(50));
    const [siparisler] = await connection.execute(
      'SELECT id, musteri_isim, musteri_soyisim, musteri_email, urun_baslik, toplam_fiyat, satin_alma_tarihi FROM siparisler ORDER BY satin_alma_tarihi DESC LIMIT 5'
    );
    if (siparisler.length === 0) {
      console.log('Henuz siparis kaydi yok.\n');
    } else {
      console.table(siparisler);
      console.log('\n');
    }

    console.log('Test basarili! Siparisler tablosu hazir.\n');

  } catch (error) {
    console.error('HATA:', error.message);
    console.error('Hata kodu:', error.code);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

testSiparislerTablosu();

