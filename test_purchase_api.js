// Purchase API'yi test et
// node test_purchase_api.js ile çalıştırın

const http = require('http');

const testData = {
  productId: 1,
  quantity: 1,
  buyer: {
    name: 'Test Kullanici',
    email: 'test@test.com',
    phone: '05551234567'
  }
};

const postData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/purchase',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log('Purchase API test ediliyor...\n');
console.log('Gonderilen veri:', testData);
console.log('\n');

const req = http.request(options, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers);
  console.log('\n');

  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const jsonData = JSON.parse(data);
      console.log('Yanit:', JSON.stringify(jsonData, null, 2));
    } catch (e) {
      console.log('Yanit (JSON degil):', data);
    }
  });
});

req.on('error', (e) => {
  console.error('HATA:', e.message);
  console.error('Backend sunucusu calisiyor mu? node server.js ile baslatin!');
});

req.write(postData);
req.end();

