const readFile = require("../utils/readFile");

async function getProducts() {
    
try {
    
let products = await readFile("products.json");
console.table(products)


} catch (error) {
    console.log(error);
    
}
}
getProducts()