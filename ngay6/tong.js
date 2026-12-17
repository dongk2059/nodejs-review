const args = process.argv.slice(2);
if (args.length === 0) {
  console.log("Cách dùng: node tong.js 3 5 7");
  process.exit(1);
}

let tong = 0;
for (const chuoi of args) {
  const so = Number(chuoi);
  if (Number.isNaN(so)) {
    console.error(`Lỗi: "${chuoi}" không phải số`);
    process.exit(1);
  }

  tong += so;
}

console.log(`Tổng = ${tong}`);
