import { cart, removeCartItem, updateCartQuantity, updateQuantity } from '../data/cart.js';
import { products } from '../data/products.js';
import { formatCurrency } from './utils/money.js';

document.querySelector('.js-checkout-header-item')
  .innerHTML = `${updateCartQuantity()} items`;

let productHTML = '';
cart.forEach((cartItem) => {
  const productId = cartItem.productId
  
  let matchingItem;

  products.forEach((product) => {
    if (product.id === productId) {
      matchingItem = product;
    }
  });
  
  productHTML +=`<div class="cart-item-container js-cart-item-container-${matchingItem.id}">
      <div class="delivery-date">
        Delivery date: Tuesday, June 21
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingItem.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingItem.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchingItem.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label js-quantity-label-${matchingItem.id}">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingItem.id}">
              Update
            </span>
            <input class= "quantity-input js-quantity-input-${matchingItem.id}" data-product-id="${matchingItem.id}">
            <span class="save-quantity-link link-primary js-save-link" data-product-id="${matchingItem.id}">Save</span>
            <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingItem.id}">
              Delete
            </span>
            <p class="error-quantity-input-${matchingItem.id}"></p>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          <div class="delivery-option">
            <input type="radio" checked
              class="delivery-option-input"
              name="delivery-option-${matchingItem.id}">
            <div>
              <div class="delivery-option-date">
                Tuesday, June 21
              </div>
              <div class="delivery-option-price">
                FREE Shipping
              </div>
            </div>
          </div>
          <div class="delivery-option">
            <input type="radio"
              class="delivery-option-input"
              name="delivery-option-${matchingItem.id}">
            <div>
              <div class="delivery-option-date">
                Wednesday, June 15
              </div>
              <div class="delivery-option-price">
                $4.99 - Shipping
              </div>
            </div>
          </div>
          <div class="delivery-option">
            <input type="radio"
              class="delivery-option-input"
              name="delivery-option-${matchingItem.id}">
            <div>
              <div class="delivery-option-date">
                Monday, June 13
              </div>
              <div class="delivery-option-price">
                $9.99 - Shipping
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
});

document.querySelector('.js-order-summary')
  .innerHTML = productHTML;

document.querySelectorAll('.js-delete-link')
  .forEach((link) => { 
    link.addEventListener('click', () => {
      const { productId } = link.dataset;
      
      removeCartItem(productId);

      document.querySelector('.js-checkout-header-item')
        .innerHTML = `${updateCartQuantity()} items`;

      const containProduct = document.querySelector(`.js-cart-item-container-${productId}`);

      containProduct.remove();
    });
  });

document.querySelectorAll('.js-update-link')
  .forEach((link) => { 
    link.addEventListener('click', () => { 
      const { productId } = link.dataset;

      const containProduct = document.querySelector(`
        .js-cart-item-container-${productId}
      `);
      
      containProduct.classList.add('is-editing-quantity');

    });
  });

function saveQuantityReuse(each) {
  const { productId } = each.dataset;
  let quantityInput = document.querySelector(`.js-quantity-input-${productId}`);

  let quantity = Number(quantityInput.value);

  if (quantity >= 1 && quantity <= 100) {
    updateQuantity(productId, quantity);

    document.querySelector(`.js-quantity-label-${productId}`)
      .innerHTML = quantity;
    
    quantityInput.value = '';
    
    document.querySelector(`.error-quantity-input-${productId}`)
      .innerHTML = '';
  } else {
    document.querySelector(`.error-quantity-input-${productId}`)
      .innerHTML = 'Invalid quantity please input the number 1 to 100';
  }


  document.querySelector('.js-checkout-header-item')
    .innerHTML = `${updateCartQuantity()} items`;



  const containProduct = document.querySelector(`.js-cart-item-container-${productId}`);

  containProduct.classList.remove('is-editing-quantity');
}

document.querySelectorAll('.js-save-link')
  .forEach((link) => {
    link.addEventListener('click', () => saveQuantityReuse(link));
  });

document.querySelectorAll(`.quantity-input`)
  .forEach((input) => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        saveQuantityReuse(input);
      }
    });
  });