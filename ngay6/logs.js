const fs = require('fs/promises');
const path = require('path');
const dayjs = require('dayjs');

async function main() {



const ngay = dayjs().format('YYYY-MM-DD');

const duongDan = path.join(__dirname, 'logs' , ngay);

await fs.mkdir(duongDan, {recursive: true});

console.log('Đã tạo: ',duongDan);
}

main().catch(err =>{
    console.error('Lỗi: ', err.message);
    process.exit(1);
});