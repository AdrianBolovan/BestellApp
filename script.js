function displayMenu() {
  let menuContainer = document.getElementById("menu_container");
  menuContainer.innerHTML = "";
  for (category in dishes) {
    menuContainer.innerHTML += `<h2 id="${category}_section" class="category-name">${category}</h2>`;
    let foodMenu = dishes[category];
    for (let index = 0; index < foodMenu.length; index++) {
      menuContainer.innerHTML += getMenuTemplate(foodMenu[index], category, index);
    }
  }
}

function displayNavigationMenu() {
  let navigationContainer = document.getElementById("menu_navigation");
  navigationContainer.innerHTML = "";
  for (category in dishes) {
    navigationContainer.innerHTML += `<a href="#${category}_section">${category}</a>`;
  }
}

function onLoad() {
  displayMenu();
  displayNavigationMenu();
  displayBasketDishes();
}

function addDishesToBasket(category, index) {
  let selectedDish = dishes[category][index];
  let basketDish = {...selectedDish};
  addedFood.push(basketDish);
  localStorage.setItem("basket", JSON.stringify(addedFood));
  displayBasketDishes();
}

function displayBasketDishes() {
  let container = document.getElementById("added_dishes");
  container.innerHTML = "";
  let localStorageFood = JSON.parse(localStorage.getItem("basket"));
  for (let index = 0; index < localStorageFood.length; index++) {
    container.innerHTML += getBasketDishesTemplate(localStorageFood[index], index);
  }
}

function removeDish(index) {
  let localStorageFood = JSON.parse(localStorage.getItem("basket"));
  localStorageFood.splice(index,1);
  localStorage.setItem("basket", JSON.stringify(localStorageFood));
  displayBasketDishes();
}

