// Lab 35 task: complete the 5 TODOs. Lab 32 (21-Public-API/recipes.html) shows the same pattern.

const API_URL = "https://www.themealdb.com/api/json/v1/1/categories.php";

// No internet? Use the sample file instead (4 categories):
// const API_URL = "categories-sample.json";

async function loadCategories() {
    const status = document.getElementById("status");
    const results = document.getElementById("results");

    // TODO 1: Loading. Show "Loading categories..." in status, and clear results.


    try {
        // TODO 2: fetch API_URL, then read the JSON into data.
        //         The list is in data.categories.


        // TODO 3: Data. Use forEach to add one line for each category:
        //         a picture (category.strCategoryThumb, width 100) and the name
        //         (category.strCategory). Lab 32 does the same with meals.


        // TODO 4: Show "14 categories loaded." (use data.categories.length).

    } catch (error) {
        // TODO 5: Error. Show a kind message in status.

    }
}

document.getElementById("loadBtn").addEventListener("click", loadCategories);
