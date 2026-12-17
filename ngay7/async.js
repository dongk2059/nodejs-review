const fs = require('fs/promises');
const path = require('path');

const fileVao = path.join(__dirname, 'data', 'lich.json');
const fileRa = path.join(__dirname, 'data', 'ketqua.txt');


async function main() {
    try{
        const chuoi = await fs.readFile(fileVao, 'utf8');
        const ds = JSON.parse(chuoi);
        const soCho = ds.filter(lich => lich.trangThai === 'PENDING').length;

        await fs.writeFile(fileRa, `Chờ duyệt: ${soCho}\n `);
        console.log('Đã ghi: ', fileRa);
    }
    catch(err)  {
        console.error('Lỗi: ', err.message);
    };



}

main();