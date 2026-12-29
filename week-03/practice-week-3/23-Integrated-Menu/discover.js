const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

// No internet? Use the sample file instead (always the same 6 meals):
// const API_URL = "meals-sample.json?s=";

async function searchRecipes() {
    const word = document.getElementById("word").value;
    const status = document.getElementById("status");
    const results = document.getElementById("results");

    // 1. Loading
    status.textContent = "Searching...";
    results.innerHTML = "";

    try {
        const response = await fetch(API_URL + word);
        const data = await response.json();

        // Nothing found? The API sends "meals": null
        if (data.meals === null) {
            status.textContent = "No recipes found. Try another word.";
            return;
        }

        // 2. Data: one card for each meal
        data.meals.forEach((meal) => {
            results.innerHTML += `
                <div class="col-md-4 mb-3">
                    <div class="card">
                        <img src="${meal.strMealThumb}" class="card-img-top">
                        <h5 class="p-2">${meal.strMeal}</h5>
                    </div>
                </div>`;
        });
        status.textContent = data.meals.length + " recipes found.";
    } catch (error) {
        // 3. Error: no internet, or the API is down
        status.textContent = "Could not load recipes. Check your internet.";
        status.style.color = "red";
    }
}

document.getElementById("searchBtn").addEventListener("click", searchRecipes);
