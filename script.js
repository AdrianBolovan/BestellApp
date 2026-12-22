function displayMenu() {
  let menuContainer = document.getElementById("menu_container");
  menuContainer.innerHTML = "";
  for (category in dishes) {
    menuContainer.innerHTML += `<h2 id="${category}_section" class="category-name">${category}</h2>`;
    let foodMenu = dishes[category];
    for (let index = 0; index < foodMenu.length; index++) {
      menuContainer.innerHTML += getMenuTemplate(
        foodMenu[index],
        category,
        index,
      );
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
  updateBasketUI();
}

function addDishesToBasket(category, index) {
  let selectedDish = dishes[category][index];
  let existingDish = addedFood.find((dish) => dish.name === selectedDish.name);

  if (existingDish) {
    existingDish.amount++;
  } else {
    let basketDish = { ...selectedDish };
    addedFood.push(basketDish);
  }
  localStorage.setItem("basket", JSON.stringify(addedFood));
  displayBasketDishes();
  orderPlaced = false;
  updateBasketUI();
}

function displayBasketDishes() {
  let container = document.getElementById("added_dishes");
  container.innerHTML = "";
  for (let index = 0; index < addedFood.length; index++) {
    container.innerHTML += getBasketDishesTemplate(addedFood[index], index);
  }
  if (addedFood.length > 0) {
    container.innerHTML += getBasketSubtotalTemplate();
  }
}

function removeDish(index) {
  addedFood.splice(index, 1);
  localStorage.setItem("basket", JSON.stringify(addedFood));
  displayBasketDishes();
  updateBasketUI();
}

function increaseDishAmount(index) {
  let selectedDish = addedFood[index];
  selectedDish.amount++;
  multiplyPrice(index);
  localStorage.setItem("basket", JSON.stringify(addedFood));
  displayBasketDishes();
}

function decreaseDishAmount(index) {
  let selectedDish = addedFood[index];
  selectedDish.amount--;
  if (selectedDish.amount === 0) {
    removeDish(index);
    return;
  }
  localStorage.setItem("basket", JSON.stringify(addedFood));
  displayBasketDishes();
  
}

function multiplyPrice(index) {
  let dishPrice = addedFood[index].price;
  let dishAmount = addedFood[index].amount;
  let result = dishPrice * dishAmount;
  return result;
}

function calculateSubtotal() {
  let subtotal = 0;
  for (let index = 0; index < addedFood.length; index++) {
    let dishPrice = addedFood[index].price;
    let dishAmount = addedFood[index].amount;
    subtotal += dishPrice * dishAmount;
  }
  return subtotal;
}

function calculateTotal() {
  let subtotal = calculateSubtotal();
  let delivery = 5;
  let total = subtotal + delivery;
  return total;
}

function placeOrder() {
  addedFood.splice(0, addedFood.length);
  localStorage.setItem("basket", JSON.stringify(addedFood));
  orderPlaced = true;
  updateBasketUI();
}

function updateBasketUI() {
  let placeholder = document.getElementById("placeholder_container");
  let dishesContainer = document.getElementById("added_dishes");
  let confirmationMessage = document.getElementById("order_confirmation");

  if (addedFood.length === 0 && !orderPlaced) {
    // show placeholder
    placeholder.classList.remove("d-none");
    dishesContainer.classList.add("d-none");
    confirmationMessage.classList.add("d-none");
  }
  if (addedFood.length > 0 && !orderPlaced) {
    // show dishes
    placeholder.classList.add("d-none");
    dishesContainer.classList.remove("d-none");
    confirmationMessage.classList.add("d-none");
  }
  if (addedFood.length === 0 && orderPlaced === true) {
    //show confirmation message
    placeholder.classList.add("d-none");
    dishesContainer.classList.add("d-none");
    confirmationMessage.classList.remove("d-none");
  }
}

function toggleMobileBasket() {
  let aside = document.getElementById("aside");
  aside.classList.toggle("open");
}
