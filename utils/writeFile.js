const fs = require("node:fs/promises");
const path = require("path");
async function writeFileToDB(filename , data) {
    await fs.writeFile(path.join(process.cwd(), "db" ,filename), JSON.stringify(data , null , 4));
    console.log(`Muvafaqqiyatli qo'shildi`);
    
}
module.exports = writeFileToDB;

