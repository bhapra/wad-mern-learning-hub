// Lab 33 task: complete the 5 TODOs. Lab 30 (20-Public-API/recipes.js) shows the same pattern.

const API_URL = "https://www.themealdb.com/api/json/v1/1/categories.php";

// No internet in the lab? Use the sample file instead (4 categories):
// const API_URL = "categories-sample.json";

// TODO 1: Write makeCard, an arrow function that takes { strCategory, strCategoryThumb }
//         and returns the HTML of one Bootstrap card (use a template literal).
//         Put the card inside <div class="col-md-3 mb-3"> ... </div>.


async function loadCategories() {
    const status = document.getElementById("status");
    const results = document.getElementById("results");

    // TODO 2: Show "Loading categories..." in status, and clear results.


    try {
        // TODO 3: fetch API_URL. If response.ok is false, throw an Error.
        //         Then read the JSON. The list is in data.categories.


        // TODO 4: Use map and join to show every category as a card.
        //         Then show "14 categories loaded."

    } catch (error) {
        // TODO 5: Show a kind error message in status, in red.

    }
}

document.getElementById("loadBtn").addEventListener("click", loadCategories);
