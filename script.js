javascript
function filterRecipes() {
  const input = document.getElementById("search").value.toLowerCase();
  const recipes = document.querySelectorAll(".recipe");

  recipes.forEach(recipe => {
    const title = recipe.querySelector("h2").textContent.toLowerCase();
    recipe.style.display = title.includes(input) ? "block" : "none";
  });
}
