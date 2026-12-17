// doiten.js: thêm tiền tố ngày vào mọi file .txt trong thư mục hoso/
// Cách chạy: node doiten.js

const fs = require('fs/promises');
const path = require('path');
const dayjs = require('dayjs');

async function main() {
  // 1. Thư mục cần xử lý
  const thuMuc = path.join(__dirname, 'hoso');

  // 2. Tiền tố: "2026-12-17_"
  const tienTo = dayjs().format('YYYY-MM-DD') + '_';

  // 3. Đọc danh sách TÊN file trong thư mục → mảng chuỗi
  const tenFiles = await fs.readdir(thuMuc);

  // 4. Xử lý từng file
  for (const ten of tenFiles) {
    if (path.extname(ten) !== '.txt') {
      console.log(`Bỏ qua: ${ten} (không phải .txt)`);
      continue;                                  // sang file tiếp theo
    }

    if (ten.startsWith(tienTo)) {
      console.log(`Bỏ qua: ${ten} (đã đổi rồi)`);
      continue;
    }

    const cu = path.join(thuMuc, ten);           // .../hoso/Lan.txt
    const moi = path.join(thuMuc, tienTo + ten); // .../hoso/2026-12-17_Lan.txt
    await fs.rename(cu, moi);
    console.log(`${ten} → ${tienTo + ten}`);
  }
}

main().catch(err => {
  console.error('Lỗi:', err.message);
  process.exit(1);
});