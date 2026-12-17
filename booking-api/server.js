const { error } = require('console');
const http = require('http');

const appointments = [
    { id: 1, benhNhan: 'Lan',  bacSi: 'Minh', ngay: '2026-12-20', gio: '09:00', trangThai: 'PENDING' },
  { id: 2, benhNhan: 'Hùng', bacSi: 'Minh', ngay: '2026-12-21', gio: '10:30', trangThai: 'APPROVED' },
];

function guiJSON(res, status, data){
    res.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify(data));

}
const server = http.createServer((req, res) =>{
    console.log(req.method, req.url);

    if(req.method === 'GET' && req.url === '/appointments'){
        guiJSON(res, 200, appointments);
        return;
    }
  if (req.method === 'POST' && req.url === '/appointments') {        // ①
    let body = '';
    req.on('data', chunk => { body += chunk; });                     // ② chuông "có thêm 1 mẩu"

    req.on('end', () => {                                           // ③ chuông "đã nhận hết"

      let data;
      try {
        data = JSON.parse(body);                                      // ④
      } catch (err) {
        return guiJSON(res, 400, { error: 'Body không phải JSON hợp lệ' });
      }


      if (!data.benhNhan || !data.ngay) {                          // ⑤ thiếu cái này HOẶC thiếu cái kia
        return guiJSON(res, 400, { error: 'Thiếu benhNhan hoặc ngay' });
      }


      const lichMoi = {
        id: appointments.length + 1,
        benhNhan: data.benhNhan,
        bacSi: data.bacSi,
        ngay: data.ngay,
        gio: data.gio,
        trangThai: 'PENDING',
      };
      appointments.push(lichMoi);
      guiJSON(res, 201, lichMoi);
    });

    return;
  }

    guiJSON(res, 404, {error: 'Không tìm thấy'});


});
server.listen(3000, () =>{
    console.log('booking-api chạy ở http://localhost:3000');
});