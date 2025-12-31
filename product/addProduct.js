const readFile = require("../utils/readFile");
const writeFileToDB = require("../utils/writeFile");

const [, , newProduct, categoryId, price] = process.argv;

async function addproducts() {
  try {
    if (!newProduct) throw new Error("Category is required");
    if (!categoryId) throw new Error("Category id is required!");
    let products = await readFile("products.json");
    let count = products.find((c)=> c.products_name == newProduct)
    let categories = await readFile("category.json");
    let checkCategory = categories.some((c) => c.id == categoryId);
    if (!checkCategory) throw new Error("invalid id");
   if(count) {
count.count = (count.count ) + 1;
   } else {
         let newProductData = {
      id: products.length ? products.at(-1).id + 1 : 1,
      products_name: newProduct,
      createdAt: new Date().toLocaleString(),
      category_id: Number(categoryId),
      count: 1,
      price: price
    };
        products.push(newProductData);

   }
    
    await writeFileToDB("products.json", products);
  } catch (error) {
    console.log(error);
  }
}
addproducts();
