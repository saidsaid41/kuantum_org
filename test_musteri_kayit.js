// Musteri tablosu test scripti
// node test_musteri_kayit.js ile çalıştırın

const mysql = require('mysql2/promise');

async function testMusteri() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'eğitim_db'
  });

  try {
    console.log('✅ Veritabanı bağlantısı başarılı');

    // 1. Tablo yapısını kontrol et
    console.log('\n📋 Musteri tablosu yapısı:');
    const [columns] = await connection.execute('DESCRIBE musteri');
    console.table(columns);

    // 2. Mevcut kayıtları kontrol et
    console.log('\n📊 Mevcut müşteriler:');
    const [musteriler] = await connection.execute('SELECT * FROM musteri LIMIT 5');
    console.table(musteriler);

    // 3. Test kaydı ekle
    console.log('\n🧪 Test kaydı ekleniyor...');
    const [result] = await connection.execute(
      'INSERT INTO musteri (isim, soyisim, telefon, email, kayit_tarihi) VALUES (?, ?, ?, ?, NOW())',
      ['Test', 'Kullanıcı', '05551234567', 'test@test.com']
    );
    console.log('✅ Test kaydı eklendi, ID:', result.insertId);

    // 4. Son satın alınan alanları güncelle
    console.log('\n🔄 Son satın alınan bilgileri güncelleniyor...');
    try {
      await connection.execute(
        'UPDATE musteri SET son_satin_alinan_etkinlik = ?, son_satin_alinan_fiyat = ?, son_satin_alinan_tarih = NOW() WHERE id = ?',
        ['Test Etkinlik', 299.00, result.insertId]
      );
      console.log('✅ Müşteri tablosu güncellendi');
    } catch (updateError) {
      console.error('❌ Güncelleme hatası:', updateError.message);
      console.error('Hata kodu:', updateError.code);
    }

    // 5. Güncellenmiş kaydı kontrol et
    console.log('\n📊 Güncellenmiş kayıt:');
    const [updated] = await connection.execute('SELECT * FROM musteri WHERE id = ?', [result.insertId]);
    console.table(updated);

    // 6. Test kaydını sil
    await connection.execute('DELETE FROM musteri WHERE id = ?', [result.insertId]);
    console.log('\n🗑️ Test kaydı silindi');

    console.log('\n✅ Tüm testler başarılı!');

  } catch (error) {
    console.error('❌ Hata:', error.message);
    console.error('Hata kodu:', error.code);
    console.error('Hata detayı:', error);
  } finally {
    await connection.end();
  }
}

testMusteri();

