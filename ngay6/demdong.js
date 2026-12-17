// demdong.js: đếm số dòng (không tính dòng trống) của một file
// Cách chạy: node demdong.js data/lich.txt

const fs = require('fs/promises');

async function main() {
  // 1. Lấy đường dẫn file: argv[0] = node, argv[1] = file script, argv[2] = đối số đầu tiên
  const duongDan = process.argv[2];

  if (!duongDan) {
    console.log('Cách dùng: node demdong.js <đường dẫn file>');
    process.exit(1);
  }

  // 2. Đọc file thành chuỗi ('utf8'). Thiếu tham số này thì nhận về Buffer (dãy byte)
  const noiDung = await fs.readFile(duongDan, 'utf8');

  // 3. Cắt theo ký tự xuống dòng, rồi bỏ các dòng trống
  const cacDong = noiDung.split('\n').filter(dong => dong.trim() !== '');

  // 4. Số dòng = số phần tử của mảng
  console.log(`File có ${cacDong.length} dòng`);
}

main().catch(err => {
  console.error('Lỗi:', err.message);
  process.exit(1);
});