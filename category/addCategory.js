const readFile = require("../utils/readFile");
const writeFileToDB = require("../utils/writeFile");

const [, , newCategory] = process.argv;

async function addCategory() {
  try {
    if (!newCategory) throw new Error("Kategoriya majburiy");
    let categories = await readFile("category.json");

    let newCategoryData = {
      id: categories.length ? categories.at(-1).id + 1 : 1,
      category_name: newCategory,
      createdAt: new Date().toLocaleString(),
    };
    categories.push(newCategoryData);
    await writeFileToDB("category.json", categories);
  } catch (error) {
    console.log(error);
  }
}
addCategory();
