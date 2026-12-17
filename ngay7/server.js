const http = require('http');

// Hàm này chạy MỖI KHI có 1 request gửi tới
const server = http.createServer((req, res) => {
  console.log(req.method, req.url);                 // in ra: GET /abc

  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });  // status + header
  res.end(JSON.stringify({ message: 'Xin chào từ booking-api' }));             // body, rồi kết thúc
});

server.listen(3000, () => {
  console.log('Server chạy ở http://localhost:3000');
});