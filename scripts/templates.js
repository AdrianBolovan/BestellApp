function getMenuTemplate(dish, category, index) {
  return `<section class="food-container">
            <div class="card">
              <div class="food-details">
                <h3>${dish.name}</h3>
                <p>${dish.ingredients}</p>
                <p>${dish.price} €</p>
              </div>
              <button class="add-button" onclick="addDishesToBasket('${category}', ${index})">
                <img
                  src="/assets/img/add_btn.svg"
                  alt="add article to basket"
                />
              </button>
            </div>
          </section>`;
}
