let dishes = {
  pizza: [
    {
      name: "Margherita",
      ingredients: "Mozzarella and tomato sauce",
      price: 10,
      amount: 1,
    },
    {
      name: "Pollo",
      ingredients:
        "Tomato sauce, mozzarella, chicken breast, mushrooms, oregano",
      price: 13.5,
      amount: 1,
    },
    {
      name: "Quattro Formaggi",
      ingredients: "Mozzarella, gorgonzola, parmesan, emmental",
      price: 14,
      amount: 1,
    },
    {
      name: "Diavola",
      ingredients: "Tomato sauce, mozzarella, spicy salami, chili",
      price: 13,
      amount: 1,
    },
    {
      name: "Hawaii",
      ingredients: "Tomato sauce, mozzarella, ham, pineapple",
      price: 12.5,
      amount: 1,
    },
    {
      name: "Vegetariana",
      ingredients: "Tomato sauce, mozzarella, zucchini, peppers, olives",
      price: 12,
      amount: 1,
    },
    {
      name: "Tonno",
      ingredients: "Tomato sauce, mozzarella, tuna, onions",
      price: 13,
      amount: 1,
    },
  ],

  desserts: [
    {
      name: "Pancakes",
      ingredients: "With Nutella or jam",
      price: 10,
      amount: 1,
    },
    {
      name: "Lavacake",
      ingredients: "With dark chocolate and vanilla cream",
      price: 12,
      amount: 1,
    },
    {
      name: "Tiramisu",
      ingredients: "Mascarpone cream, coffee, cocoa",
      price: 8,
      amount: 1,
    },
  ],

  drinks: [
    {
      name: "Pepsi",
      price: 2.5,
      amount: 1,
    },
    {
      name: "Fanta",
      price: 2,
      amount: 1,
    },
    {
      name: "Coca-Cola",
      price: 2.5,
      amount: 1,
    },
    {
      name: "Sprite",
      price: 2.5,
      amount: 1,
    },
    {
      name: "Orange Juice",
      price: 3.5,
      amount: 1,
    },
    {
      name: "Apple Juice",
      price: 3.5,
      amount: 1,
    },
    {
      name: "Still Water",
      price: 2,
      amount: 1,
    },
    {
      name: "Sparkling Water",
      price: 2,
      amount: 1,
    },
    {
      name: "Ice Tea Lemon",
      price: 3,
      amount: 1,
    },
  ],
};

function getMenuTemplate(dish) {
  return `<section class="food-container">
            <div class="card">
              <div class="food-details">
                <h3>${dish.name}</h3>
                <p>${dish.ingredients}</p>
                <p>${dish.price}</p>
              </div>
              <button class="add-button">
                <img
                  src="/assets/img/add_btn.svg"
                  alt="add article to basket"
                />
              </button>
            </div>
          </section>`;
}

function renderMenu() {
  //where to render
  let container = document.getElementById("menu_container");
  container.innerHTML = "";

  //find and display category
  for (category in dishes) {
    container.innerHTML += `<h2 class="category-name"> ${category}</h2> `;

    //find and display dishes
    let dishesPerCategory = dishes[category];
    for (let index = 0; index < dishesPerCategory.length; index++) {
      container.innerHTML += getMenuTemplate(dishesPerCategory[index]);
    }
  }
}
