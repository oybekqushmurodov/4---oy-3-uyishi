const readFile = require("../utils/readFile");
const writeFile = require("../utils/writeFile");
let [, , productId, newProductName, newPrice] = process.argv;

async function updateproduct() {
if(!productId) throw new Error("product ID is requierd")
 let products = await readFile("products.json");
let product = products.find((c)=> c.id == productId )
if (!product) {
    throw new Error("BUnday kategoriya mavjud emas!!!!")
}

product.products_name = newProductName;
product.updatedAt = new Date().toLocaleString()
product.price = newPrice;

await writeFile("products.json" ,products)
console.log("Muvaffaqiyatli yangilandi");

}
updateproduct()