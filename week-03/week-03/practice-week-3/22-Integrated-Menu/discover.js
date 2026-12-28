const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

// No internet in the lab? Use the sample file instead (it always shows the same 6 meals):
// const API_URL = "meals-sample.json?s=";

// One card for one meal. The API's names start with "str".
const makeCard = ({ strMeal, strCategory, strArea, strMealThumb }) => `
    <div class="col-md-4 mb-3">
        <div class="card h-100">
            <img src="${strMealThumb}" class="card-img-top" alt="${strMeal}" style="height: 160px; object-fit: cover;">
            <div class="card-body">
                <h5>${strMeal}</h5>
                <p class="text-secondary mb-0">${strCategory} | ${strArea}</p>
            </div>
        </div>
    </div>
`;

async function searchRecipes(event) {
    event.preventDefault();   // stop the form from reloading the page

    const term = document.getElementById("term").value;
    const status = document.getElementById("status");
    const results = document.getElementById("results");

    // State 1: LOADING
    status.className = "text-secondary";
    status.textContent = "Searching...";
    results.innerHTML = "";

    try {
        const response = await fetch(API_URL + term);
        if (!response.ok) {
            throw new Error("Server said " + response.status);
        }
        const data = await response.json();

        // The API sends { "meals": null } when nothing matches
        if (data.meals === null) {
            status.textContent = `No recipes found for "${term}". Try another word.`;
            return;
        }

        // State 2: DATA
        results.innerHTML = data.meals.map(makeCard).join("");
        status.className = "text-success";
        status.textContent = `${data.meals.length} recipes found.`;
    } catch (error) {
        // State 3: ERROR
        status.className = "text-danger";
        status.textContent = "Could not load recipes. Check your internet and try again.";
    }
}

document.getElementById("searchForm").addEventListener("submit", searchRecipes);
