const readFile = require("../utils/readFile");
const writeFile = require("../utils/writeFile");
let [, , categoryId, newCategoryName] = process.argv;

async function updateCategory() {
if(!categoryId) throw new Error("Category ID is requierd")
 let categories = await readFile("category.json");
let category = categories.find((c)=> c.id == categoryId )
if (!category) {
    throw new Error("BUnday kategoriya mavjud emas!!!!")
}

category.category_name = newCategoryName;
category.updatedAt = new Date().toLocaleString()

await writeFile("category.json" ,categories)
console.log("Muvaffaqiyatli yangilandi");

}
updateCategory()