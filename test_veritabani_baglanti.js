// Veritabanı bağlantı testi
// node test_veritabani_baglanti.js ile çalıştırın

const mysql = require('mysql2/promise');

async function testBaglanti() {
  console.log('🔌 Veritabanı bağlantısı test ediliyor...\n');

  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'eğitim_db'
    });

    console.log('✅ Veritabanı bağlantısı başarılı!\n');

    // 1. Tabloları listele
    console.log('📋 Mevcut tablolar:');
    const [tables] = await connection.execute('SHOW TABLES');
    console.table(tables.map(t => Object.values(t)[0]));

    // 2. Musteri tablosu yapısı
    console.log('\n📊 Musteri tablosu yapısı:');
    const [musteriColumns] = await connection.execute('DESCRIBE musteri');
    console.table(musteriColumns);

    // 3. Urunler tablosu yapısı
    console.log('\n📊 Urunler tablosu yapısı:');
    const [urunlerColumns] = await connection.execute('DESCRIBE urunler');
    console.table(urunlerColumns);

    // 4. Siparisler tablosu yapısı
    console.log('\n📊 Siparisler tablosu yapısı:');
    try {
      const [siparislerColumns] = await connection.execute('DESCRIBE siparisler');
      console.table(siparislerColumns);
    } catch (e) {
      console.log('❌ Siparisler tablosu bulunamadı!');
    }

    // 5. Test INSERT (musteri)
    console.log('\n🧪 Musteri tablosuna test kaydı ekleniyor...');
    try {
      const [result] = await connection.execute(
        'INSERT INTO musteri (isim, soyisim, telefon, email, kayit_tarihi) VALUES (?, ?, ?, ?, NOW())',
        ['Test', 'Kullanıcı', '05559998877', 'testbaglanti@test.com']
      );
      console.log('✅ Test kaydı eklendi, ID:', result.insertId);

      // Güncelleme testi
      console.log('\n🔄 Son satın alınan bilgileri güncelleniyor...');
      await connection.execute(
        'UPDATE musteri SET son_satin_alinan_etkinlik = ?, son_satin_alinan_fiyat = ?, son_satin_alinan_tarih = NOW() WHERE id = ?',
        ['Test Etkinlik', 299.00, result.insertId]
      );
      console.log('✅ Güncelleme başarılı!');

      // Kontrol
      const [updated] = await connection.execute('SELECT * FROM musteri WHERE id = ?', [result.insertId]);
      console.log('\n📊 Güncellenmiş kayıt:');
      console.table(updated);

      // Temizlik
      await connection.execute('DELETE FROM musteri WHERE id = ?', [result.insertId]);
      console.log('\n🗑️ Test kaydı silindi');
    } catch (insertError) {
      console.error('❌ INSERT hatası:', insertError.message);
      console.error('Hata kodu:', insertError.code);
    }

    await connection.end();
    console.log('\n✅ Tüm testler tamamlandı!');

  } catch (error) {
    console.error('❌ Bağlantı hatası:', error.message);
    console.error('Hata kodu:', error.code);
    console.error('\n💡 Kontrol edin:');
    console.log('  1. XAMPP MySQL servisi çalışıyor mu?');
    console.log('  2. Veritabanı adı doğru mu? (eğitim_db)');
    console.log('  3. Kullanıcı adı ve şifre doğru mu? (root, şifre yok)');
  }
}

testBaglanti();

