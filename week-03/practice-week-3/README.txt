CAMPUSBITE - WEEK 3: ES6+ JAVASCRIPT AND THE FETCH API
Open the entire extracted practice-week-3 folder in VS Code. Right-click
start.html and choose Open with Live Server. All labs are linked in teaching
order. Live Server is a must this week: fetch does not work when a file is
opened by double-clicking.
Do not move individual files: Bootstrap, images and menu.json are linked by
folder path. Labs 32, 33, 34 (Discover) and 35 need the internet.

The story: Lakshmi aunty changes the menu every morning. In Week 2 the dishes
were typed into the Menu page and the Order page. This week:
  data in code -> page builds itself -> data in one file -> data from the internet.

Suggested classroom route (60 minutes of demonstration):
- 5 min : the story. Open Week 2's menu and order pages: dishes typed twice.
- 12 min: arrow functions from scratch (15): one bill function written four
          ways, the four rules, then arrows on clicks, timers and lists.
- 8 min : template literals, destructuring and spread (16, 17).
- 6 min : food within your budget: filter, map, find (18).
- 8 min : why await (19/why-await.html), then the kitchen token:
          promise, async/await, try/catch (19/token.html).
- 10 min: JSON, then fetch menu.json with loading, data and error (20).
          Press F12 > Network: see menu.json (200), then menuu.json (404).
- 8 min : API Playground (25): public APIs in the browser and Postman
          (GET, POST, PUT, DELETE).
- 8 min : Discover recipes from TheMealDB (21). Open the API URL first.
- 3 min : CampusBite (23). Change Filter Coffee to 30 in menu.json:
          Menu and Place Order both change.
Then students do the Lab 35 task (24-Lab-Task). 22 (weather) is optional.

No internet in the lab? In 21-Public-API/recipes.html, 23-Integrated-Menu/discover.js
and 24-Lab-Task/category-explorer.js, swap the two API_URL lines. The sample
JSON files then work offline.
Public data: TheMealDB (recipes) and Open-Meteo (weather) need no sign-up or key.
