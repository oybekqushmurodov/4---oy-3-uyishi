const readFile = require("../utils/readFile");
const writeFile = require("../utils/writeFile");

async function deleteCategory() {
    const [, , category_id] = process.argv;

    if (!category_id) {
throw new Error("Category ID kiritng")
    }

    const categories = await readFile("category.json"); 
    const filtered = categories.filter(c => c.id != category_id); 

    await writeFile("category.json", filtered); 

    console.log("Category muvaffaqiyatli o‘chirildi");
}

deleteCategory();
