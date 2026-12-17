const fs = require('fs/promises');      // bản dùng Promise, nên được await
const path = require('path');

async function main() {
  const thuMuc = path.join(__dirname, 'data');          // .../ngay6/data
  const file = path.join(thuMuc, 'lich.txt');

  await fs.mkdir(thuMuc, { recursive: true });           // tạo thư mục, có sẵn rồi thì bỏ qua
  await fs.writeFile(file, 'Lan,2026-12-20,09:00\n');    // ghi đè cả file
  await fs.appendFile(file, 'Hùng,2026-12-21,10:30\n');
  // ghi thêm vào cuối

  const noiDung = await fs.readFile(file, 'utf8');
  console.log(noiDung);
}

main().catch(err => console.error('Lỗi:', err.message));  // giống try/catch ở Java