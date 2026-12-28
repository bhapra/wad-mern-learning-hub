CAMPUSBITE - WEEK 3: ES6+ JAVASCRIPT AND THE FETCH API
Open the entire extracted practice-week-3 folder in VS Code. Right-click
start.html and choose Open with Live Server. All labs are linked in teaching
order. Live Server is a must this week: fetch does not work when a file is
opened by double-clicking.
Do not move individual files: Bootstrap, images and menu.json are linked by
folder path. Labs 30, 31, 32 (Discover) and 33 need the internet.

The story: Lakshmi aunty changes the menu every morning. In Week 2 the dishes
were typed into the Menu page and the Order page. This week:
  data in code -> page builds itself -> data in one file -> data from the internet.

Suggested classroom route (60 minutes of demonstration):
- 5 min : the story. Open Week 2's menu and order pages: dishes typed twice.
- 10 min: template literals, destructuring and spread (15, 16).
- 8 min : food within your budget: filter, map, find (17).
- 10 min: the kitchen token: promise, async/await, try/catch (18).
- 12 min: JSON, then fetch menu.json with loading, data and error (19).
          Press F12 > Network: see menu.json (200), then menuu.json (404).
- 10 min: Discover recipes from TheMealDB (20). Open the API URL first.
- 5 min : CampusBite (22). Change Filter Coffee to 30 in menu.json:
          Menu and Place Order both change.
Then students do the Lab 33 task (23-Lab-Task). 21 (weather) is optional.

No internet in the lab? In 20-Public-API/recipes.js, 22-Integrated-Menu/discover.js
and 23-Lab-Task/category-explorer.js, swap the two API_URL lines. The sample
JSON files then work offline.
Public data: TheMealDB (recipes) and Open-Meteo (weather) need no sign-up or key.
