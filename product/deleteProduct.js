const readFile = require("../utils/readFile");
const writeFile = require("../utils/writeFile");

async function deleteProducts() {
    const [, , product_id] = process.argv;

    if (!product_id) {
throw new Error("Product ID kiritng")
    }

    const products = await readFile("products.json"); 
    const filtered = products.filter(c => c.id != product_id); 

    await writeFile("products.json", filtered); 

    console.log("Product muvaffaqiyatli o‘chirildi");
}
 deleteProducts();
