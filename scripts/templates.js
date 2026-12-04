function getMenuTemplate(dish) {
  return `<section class="food-container">
            <div class="card">
              <div class="food-details">
                <h3>${dish.name}</h3>
                <p>${dish.ingredients}</p>
                <p>${dish.price} €</p>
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
