const fs = require('fs/promises');
 const dayjs = require('dayjs');

 async function main() {
    const message = process.argv[2];

    if(!message){
        console.log(`Cách dùng: node log.js "<nội dung>"`);
        process.exit(1);
    }

    const gio = dayjs().format('YYYY-MM-DD HH:mm:ss');

    const dong = `[${gio}] ${message} \n`;
    await fs.appendFile('app.log', dong);

    console.log('Đã ghi: ', dong.trim());
 }

 main().catch(err =>{
    console.error('Lỗi:', err.message);

    process.exit(1);
 })