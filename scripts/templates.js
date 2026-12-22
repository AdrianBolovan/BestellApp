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

              <button onclick="toggleMobileBasket()" class="header-btn-mobile open-mobile-basket">
              <img
                src="/assets/img/shopping_cart_mobile.svg"
                alt="shopping cart mobile devices"
              />
              </button>
            </div>
          </section>`;
}

function getBasketDishesTemplate(dish, index) {
  return `<div class="dish-name-amount">
              <h3>${dish.name}</h3>
              <div class="buttons-container">
                <button onclick = "increaseDishAmount(${index})" class="add-remove-dish">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    height="24px"
                    width="24px"
                    fill="currentColor"
                  >
                    <path d="M11,13H5V11h6V5h2v6h6v2H13v6H11V13Z" />
                  </svg>
                </button>
                <p>${dish.amount}</p>
                <button onclick = "decreaseDishAmount(${index})" class="add-remove-dish">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    height="24px"
                    width="24px"
                    fill="currentColor"
                  >
                    <path d="M5,13V11H19v2H5Z" />
                  </svg>
                </button>
                <p>${multiplyPrice(index)} €</p>
                <button onclick= "removeDish(${index})" class="add-remove-dish">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    height="24px"
                    width="24px"
                    fill="currentColor"
                  >
                    <path
                      d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z"
                    />
                  </svg>
                </button>
              </div>
            </div>`;
}

function getBasketSubtotalTemplate() {
  return `<div class="cut-line"></div>
            <table>
              <tr>
                <td>Subtotal</td>
                <td>${calculateSubtotal()} €</td>
              </tr>
              <tr>
                <td>Delivery fee</td>
                <td>5 €</td>
              </tr>
              <tr>
                <td>Total </td>
                <td>${calculateTotal()} €</td>
              </tr>
            </table>`;
}
