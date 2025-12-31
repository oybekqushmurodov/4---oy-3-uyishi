const readFile = require("../utils/readFile");
const [, , categoryId] = process.argv
async function getProducts() {
    
try {
    
let products = await readFile("category.json");
if(categoryId) {
let categories = await readFile("category.json");
    let checkCategory = categories.some((c) => c.id == categoryId);
    if (!checkCategory) throw new Error("invalid id");
products = products.filter((product)=> product.category_id == categoryId)

}
console.table(products)


} catch (error) {
    console.log(error);
    
}
}
getProducts()