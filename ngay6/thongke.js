const fs = require('fs/promises');
const path = require('path');

async function main(){
    const duongDan = path.join(__dirname ,'data', 'Lich.json');
    const chuoi = await fs.readFile(duongDan, 'utf8');
    const ds = JSON.parse(chuoi);

    const dem ={};
    for(const lich of ds){
        const k = lich.trangThai;
        dem[k] = (dem[k] || 0) + 1;
    }


    for(const k in dem){
        console.log(`${k}: ${dem[k]}`);
    }
    console.log(`Tổng: ${ds.length} lịch`);


}
main().catch(err => {
  console.error('Lỗi:', err.message);
  process.exit(1);
});