# Week 3 Notes: ES6+ JavaScript, async/await and APIs

**WAD (25SD5CS202) · II B.Tech CSE · VNRVJIET**

These notes explain the ideas. The **Lab Guide PDF** gives the step-by-step labs. Read the notes first, then do the labs.

---

## 1. The story in one line

In Week 2, CampusBite's dishes were typed into the HTML by hand. This week the menu becomes **data**, JavaScript **builds the page** from that data, and finally the data comes **from the internet**.

---

## 2. The ES6 toolkit

ES6 (2015) and later versions added shorter, clearer ways to write JavaScript. You will use these five tools in every lab from now on.

### 2.1 Arrow functions

A shorter way to write a function.

```js
// Normal function
function bill(price, quantity) {
    return price * quantity;
}

// Arrow function: same job
const bill = (price, quantity) => price * quantity;

bill(80, 2);   // 160
```

| Rule | Example |
|---|---|
| No input: empty brackets | `const greet = () => "Welcome!";` |
| One input | `const gst = (price) => price * 0.05;` |
| Two or more inputs | `const bill = (price, qty) => price * qty;` |
| Many lines: use `{ }` and write `return` | `const total = (a, b) => { const sum = a + b; return sum; };` |

**Common mistake:** `(a, b) => { a + b }` gives `undefined`, because there are curly brackets but no `return`.

### 2.2 Template literals

Build text with backticks `` ` `` and `${ }`.

```js
const dish = "Masala Dosa";
const price = 45;

console.log(`${dish} costs ₹${price}`);        // Masala Dosa costs ₹45
console.log(`2 plates: ₹${price * 2}`);         // 2 plates: ₹90
```

**Common mistake:** `"${dish}"` with normal quotes prints `${dish}` as plain text. Only backticks fill in the value.

### 2.3 Destructuring

Take values out of an object in one line.

```js
const dish = { name: "Cold Coffee", price: 40 };

const { name, price } = dish;
console.log(name, price);    // Cold Coffee 40
```

The variable names must match the keys. `const { dishName } = dish` gives `undefined`.

### 2.4 Spread `...`

Copy a list or an object, then change the copy. The original stays the same.

```js
const tiffins = ["Dosa", "Idli"];
const moreTiffins = [...tiffins, "Vada"];        // ["Dosa", "Idli", "Vada"]

const meal = { name: "Veg Meal", price: 80 };
const offerMeal = { ...meal, price: 70 };         // { name: "Veg Meal", price: 70 }
```

### 2.5 filter, map, find

They loop over a list for you, so you don't write a `for` loop.

```js
const dishes = [
    { name: "Veg Meal",    type: "Veg", price: 80 },
    { name: "Masala Dosa", type: "Veg", price: 45 },
    { name: "Cold Coffee", type: "Veg", price: 40 }
];
```

**filter: the sieve (keep only some)**

The story: "I have only ₹50. What can I buy?"

```js
const cheap = dishes.filter((d) => d.price <= 50);
// Masala Dosa, Cold Coffee
```

```
Veg Meal ₹80      ✗ out
Masala Dosa ₹45   ✓ keep
Cold Coffee ₹40   ✓ keep
```

filter asks every item one yes/no question and keeps the yes ones. **3 go in, 2 come out.** It's like Swiggy's "Veg only" or "Under ₹100" switch.

**map: the machine (change every one)**

The story: "Sankranti offer: ₹5 off every dish."

```js
const prices = [80, 45, 40];
const offerPrices = prices.map((p) => p - 5);
// [75, 40, 35]
```

```
₹80  →  ₹75
₹45  →  ₹40
₹40  →  ₹35
```

map changes every item. **3 go in, 3 come out.** The original `prices` is still `[80, 45, 40]`.

The real use of map is turning data into HTML:

```js
const cards = dishes.map((d) => `<div class="card">${d.name}</div>`);
```

That is how apps show 50 restaurants. Nobody types 50 cards: map makes them from the data.

**Both together: first choose, then change**

```js
dishes
    .filter((d) => d.price <= 50)
    .map((d) => d.name);
// ["Masala Dosa", "Cold Coffee"]
```

**find: get one item**

```js
const dosa = dishes.find((d) => d.name === "Masala Dosa");
// { name: "Masala Dosa", type: "Veg", price: 45 }, or undefined if not found
```

| Method | Goes in | Comes out | Question it asks |
|---|---|---|---|
| `filter` | 3 dishes | fewer dishes | "Keep this one?" |
| `map` | 3 dishes | 3 new things | "Change it into what?" |
| `find` | 3 dishes | 1 dish, or `undefined` | "Is this the one?" |

**Practice:** `18-Map-Filter-Find/02-filter-and-map.html` (2 examples and 2 exercises each), then `budget.html`.

---

## 3. async and await, explained slowly

This is the most important idea of the week. Take your time with it.

### 3.1 The problem: some work takes time

Most JavaScript lines finish instantly. But some jobs take time:

- getting data from the internet (`fetch`)
- reading a file
- a timer

JavaScript does **not** stop and wait for these. If it did, the whole page would freeze.

### 3.2 The canteen token (a Promise)

At the canteen, you pay for a Veg Meal. You don't get the food at once. You get **token 101**. The food comes later.

| At the canteen | In JavaScript |
|---|---|
| The token you get now | a **Promise** |
| Waiting for your token to be called | `await` |
| Food is ready | the Promise **resolves** (success) |
| "Sorry, sold out" | the Promise **rejects** (failure) |
| The plan for "sold out" | `catch` |

A **Promise** is a token: "the answer is coming later".

### 3.3 Without await, you get the token, not the food

```js
const food = prepareOrder("Veg Meal");    // no await
console.log(food);                          // Promise { <pending> }
```

On a web page this shows `[object Promise]`. That is the token. We did not wait for the food.

### 3.4 With await, you get the food

```js
const food = await prepareOrder("Veg Meal");   // wait here
console.log(food);                               // "Veg Meal is ready!"
```

`await` means: **wait here until the answer comes, then go to the next line.**

### 3.5 Rule: await works only inside an async function

```js
async function placeOrder() {
    const food = await prepareOrder("Veg Meal");
    console.log(food);
}

// Arrow function version
const placeOrder = async () => {
    const food = await prepareOrder("Veg Meal");
    console.log(food);
};
```

`async` in front of a function means "this function will use await inside it".
Without `async`, you get the error: *await is only valid in async functions*.

### 3.6 The page does not freeze

```js
placeOrder();                                   // takes 2 seconds
console.log("Meanwhile, chat with friends.");   // runs AT ONCE
```

Output:

```
Meanwhile, chat with friends.
Veg Meal is ready!            (2 seconds later)
```

Only the code **inside** the async function waits. Everything else keeps running. That is why apps like Swiggy keep scrolling while restaurants load.

### 3.7 try and catch: the plan for failure

```js
async function placeOrder(dish) {
    try {
        const food = await prepareOrder(dish);   // plan A
        console.log(food);
    } catch (error) {
        console.log(error.message);              // plan B: "Sorry, Biryani is sold out."
    }
}
```

- `try`: the normal path.
- `catch`: runs only if something goes wrong (sold out, no internet, server down).

### 3.8 fetch uses two awaits

`fetch` goes over the internet, so it is slow, and it gives a Promise. Reading the JSON also gives a Promise.

```js
const response = await fetch(url);       // 1. wait for the reply to arrive
const data = await response.json();      // 2. wait for the JSON text to become an object
```

Think of a parcel: first you wait for the parcel to arrive, then you open it.

### 3.9 async/await in 4 lines (memorise this)

1. Slow work (like `fetch`) gives a **Promise** (a token).
2. `await` waits for the real answer.
3. `await` works only inside an `async` function.
4. `try` / `catch` handles failure.

**Practice:** `19-Async-Await/why-await.html` (without vs with await), then `19-Async-Await/token.html` (the kitchen token).

---

## 4. APIs, JSON and Postman

### 4.1 What is an API?

At the canteen:

| Canteen | Web |
|---|---|
| Customer | Your web page (the client) |
| Waiter | The **API** |
| Kitchen | The server |
| Order slip | The request |
| Plate of food | The response (JSON) |
| Menu card | The API documentation |

You never walk into the kitchen. You ask the waiter, using the menu card. An API is the waiter: a fixed set of things you can ask a server for.

### 4.2 JSON

JSON is data written as text, in the shape of JavaScript objects and lists.

```json
{
    "name": "Masala Dosa",
    "price": 45,
    "available": true
}
```

JSON rules:

- Keys always in **double quotes**.
- Text in double quotes. Numbers and `true` / `false` without quotes.
- No comma after the last item.
- No comments.

### 4.3 Parts of a URL

```
https://www.themealdb.com/api/json/v1/1/search.php?s=paneer
\___________________/\____________________________/\________/
       server                    path                 query
```

| Part | Meaning |
|---|---|
| Server | Which restaurant |
| Path | Which counter or dish |
| Query (after `?`) | Your choices, like `s=paneer` |

### 4.4 The method: what you want to do

The URL says **where** to go. The method says **what** to do there.

| Method | Means | At the canteen | Usual reply |
|---|---|---|---|
| GET | Give me | Show me the menu | 200 OK |
| POST | Create this | Place a new order | 201 Created |
| PUT | Update this | Change my order | 200 OK |
| DELETE | Remove this | Cancel my order | 200 OK |

API docs write `GET /users/1`. In Postman, that is two parts: **GET** in the dropdown, and the full URL in the box. The browser address bar always sends GET.

### 4.5 Status codes

| Code | Means | Example |
|---|---|---|
| 200 | OK, here is your answer | The menu came back |
| 201 | Created | Your new order was saved |
| 404 | Not found | "We don't sell pizza" |
| 500 | Server error | The kitchen has a problem |

Quick memory: **2xx = good, 4xx = you asked wrong, 5xx = the server broke.**

### 4.6 Free APIs to try (no key needed)

Open these in the browser, or in Postman. Clickable links are in `25-API-Playground/playground.html`.

| API | Try |
|---|---|
| JSONPlaceholder (fake users and posts) | `https://jsonplaceholder.typicode.com/users/1` |
| TheMealDB (recipes) | `https://www.themealdb.com/api/json/v1/1/search.php?s=paneer` |
| PokéAPI | `https://pokeapi.co/api/v2/pokemon/pikachu` |
| Dog CEO | `https://dog.ceo/api/breeds/image/random` |
| Open-Meteo (weather) | `https://api.open-meteo.com/v1/forecast?latitude=17.54&longitude=78.38&current=temperature_2m` |

**Do we need to write server code to use these?** No. These servers already exist on the internet. We only send requests.

### 4.7 Postman in 5 steps

1. Open Postman. Click **New**, then **HTTP Request**.
2. Choose the method in the dropdown (GET, POST, PUT, DELETE).
3. Paste the URL.
4. For POST or PUT: click **Body**, then **raw**, then choose **JSON**, and type your JSON.
5. Click **Send**. Read the **Status**, the **Time** and the **Body**.

Try all four on JSONPlaceholder:

| Method | URL | Body | Result |
|---|---|---|---|
| GET | `https://jsonplaceholder.typicode.com/posts/1` | none | 200 |
| POST | `https://jsonplaceholder.typicode.com/posts` | `{ "title": "Masala Dosa", "userId": 1 }` | 201, `"id": 101` |
| PUT | `https://jsonplaceholder.typicode.com/posts/1` | `{ "id": 1, "title": "Updated", "userId": 1 }` | 200 |
| DELETE | `https://jsonplaceholder.typicode.com/posts/1` | none | 200 |

**The twist:** now GET `/posts/101`. You get **404**. JSONPlaceholder is a practice server: it replies as if it saved your post, but it saves nothing. In Week 4 we build a real server that does save.

---

## 5. The practice app, line by line

**Syllabus task:** *Create a practice application that fetches data from a public API and displays it dynamically, with error handling and loading states.*

Our app: **Discover recipes** (`21-Public-API/recipes.html`). Type a dish, click Search, and recipe cards appear.

```js
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

async function searchRecipes() {
    const word = document.getElementById("word").value;
    const status = document.getElementById("status");
    const results = document.getElementById("results");

    // 1. Loading state
    status.textContent = "Searching...";
    results.innerHTML = "";

    try {
        const response = await fetch(API_URL + word);   // send the request
        const data = await response.json();             // read the JSON

        // Nothing found? The API sends "meals": null
        if (data.meals === null) {
            status.textContent = "No recipes found. Try another word.";
            return;
        }

        // 2. Data: one card for each meal
        data.meals.forEach((meal) => {
            const { strMeal, strMealThumb, strArea } = meal;
            results.innerHTML += `
                <div class="card">
                    <img src="${strMealThumb}">
                    <h3>${strMeal}</h3>
                    <p>${strArea} dish</p>
                </div>`;
        });
        status.textContent = data.meals.length + " recipes found.";

    } catch (error) {
        // 3. Error state: no internet, or the API is down
        status.textContent = "Could not load recipes. Check your internet.";
    }
}

document.getElementById("searchBtn").addEventListener("click", searchRecipes);
```

| Line | Week 3 tool used |
|---|---|
| `async function` and `await fetch(...)` | async/await |
| `"Searching..."` | loading state |
| `data.meals === null` | handling "nothing found" |
| `const { strMeal, ... } = meal` | destructuring |
| `` `<h3>${strMeal}</h3>` `` | template literal |
| `forEach((meal) => { ... })` | arrow function |
| `catch (error)` | error handling |

**Test all three states:**

1. Search `paneer`: cards appear (data).
2. Search `xyz`: "No recipes found".
3. Turn off Wi-Fi and search: the error message.

In Postman you clicked **Send**. Now your code clicks Send and shows the reply on a web page.

---

## 6. When something goes wrong

| You see | Fix |
|---|---|
| `[object Promise]` on the page | You forgot `await` |
| *await is only valid in async functions* | Add `async` before the function |
| *Failed to fetch* on a local `.json` file | Open the page with **Live Server**, not by double-clicking |
| 404 | Check the spelling of the URL or file name |
| *Unexpected token* in JSON | A missing comma, single quotes, or an extra comma |
| Everything shows twice | Clear old results first: `results.innerHTML = ""` |

Debug habit: **F12 → Console** (read the red line), then **F12 → Network** (is the request there? 200 or 404?), then add `console.log(data)`.

---

## 7. Viva questions

1. **What is an arrow function?** A shorter way to write a function: `(a, b) => a + b`.
2. **Why use template literals?** To put values inside text easily with backticks and `${ }`.
3. **What does destructuring do?** Takes values out of an object into variables in one line.
4. **What does spread do?** Copies a list or an object into a new one.
5. **map vs filter vs find?** filter keeps only some (fewer come out). map changes every item (same number come out). find gives one item.
6. **What is a Promise?** A token for an answer that will come later.
7. **Why do we need await?** To wait for the real answer instead of getting the Promise (the token).
8. **Where can we use await?** Only inside an `async` function.
9. **Why two awaits with fetch?** One to wait for the reply, one to read the JSON.
10. **What is an API?** The waiter between the page and the server: a fixed list of things you can ask for.
11. **GET vs POST?** GET reads data. POST creates new data.
12. **What does 404 mean?** Not found: the server doesn't have what you asked for.
13. **What are loading and error states?** Messages that show while waiting, and when something fails, so the page is never blank.
14. **Did we write server code this week?** No. We used servers that already exist. In Week 4 we build our own with Node.js and Express.

---

## 8. Where things are

| Folder | What |
|---|---|
| `15` to `17` | ES6: arrows, template literals, destructuring, spread |
| `18-Map-Filter-Find` | `02-filter-and-map.html` (examples and exercises), `budget.html` |
| `19-Async-Await` | `why-await.html`, then `token.html` |
| `20-JSON-and-Fetch` | JSON, and fetch `menu.json` with loading, data and error |
| `25-API-Playground` | Clickable public APIs and Postman steps |
| `21-Public-API` | **The practice app:** Discover recipes |
| `22-Weather-API` | Live campus weather (optional) |
| `23-Integrated-Menu` | CampusBite: Menu and Order read one `menu.json` |
| `24-Lab-Task` | **Your lab task:** Food Category Explorer |

**Next week:** we build our own API with Node.js and Express, and CampusBite gets its menu from it.
