import { cart } from '../../data/cart-class.js';
import { getProduct } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import {
  deliveryOptions,
  getDeliveryOption
} from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { renderCheckoutHeader } from './checkoutHeader.js';
import { calculateDeliveryDate } from '../../data/deliveryOptions.js';

export function renderOrderSummary() {
  let productHTML = '';
  cart.cartItems.forEach((cartItem) => {
    const productId = cartItem.productId

    const matchingItem = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;

    let deliveryOption = getDeliveryOption(deliveryOptionId);

    const dateString = calculateDeliveryDate(deliveryOption);

    productHTML += `
    <div class="cart-item-container 
      js-test-cart-item-container
      js-cart-item-container-${matchingItem.id}">
      <div class="delivery-date">
        Delivery date: ${dateString}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingItem.image}">

        <div class="cart-item-details">
          <div class="product-name js-test-product-name-${matchingItem.id}">
            ${matchingItem.name}
          </div>
          <div class="product-price js-test-product-price-${matchingItem.id}">
            ${matchingItem.getPrice()}
          </div>
          <div class="product-quantity
            js-test-product-quantity-${matchingItem.id}">
            <span>
              Quantity: <span class="quantity-label js-quantity-label-${matchingItem.id}">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingItem.id}">
              Update
            </span>
            <input class= "quantity-input js-quantity-input-${matchingItem.id}" data-product-id="${matchingItem.id}">
            <span class="save-quantity-link link-primary js-save-link" data-product-id="${matchingItem.id}">Save</span>
            <span class="delete-quantity-link link-primary js-delete-link
            js-test-delete-link-${matchingItem.id}" data-product-id="${matchingItem.id}">
              Delete
            </span>
            <p class="error-quantity-input-${matchingItem.id}"></p>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          ${deliveryOptionHTML(matchingItem, cartItem)}
        </div>
      </div>
    </div>
  `;
  });

  function deliveryOptionHTML(matchingItem, cartItem) {
    let html = '';
    deliveryOptions.forEach((deliveryOption) => {
      const dateString = calculateDeliveryDate(deliveryOption);
      const priceString = deliveryOption.priceCents === 0 ? 'FREE' : `$${formatCurrency(deliveryOption.priceCents)} -`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += `
    <div class="delivery-option js-delivery-options js-test-delivery-option-${matchingItem.id}-${deliveryOption.id}" data-product-id="${matchingItem.id}" data-delivery-option-id="${deliveryOption.id}">
      <input type="radio"
        ${isChecked ? 'checked' : ''}
        class="delivery-option-input js-test-delivery-option-input-${matchingItem.id}-${deliveryOption.id}"
        name="delivery-option-${matchingItem.id}">
      <div>
        <div class="delivery-option-date">
          ${dateString}
        </div>
        <div class="delivery-option-price">
          ${priceString} Shipping
        </div>
      </div>
    </div>
    `;
    });
    return html;
  }

  document.querySelector('.js-order-summary')
    .innerHTML = productHTML;

  document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const { productId } = link.dataset;

        cart.removeCartItem(productId);

        renderOrderSummary();
        renderCheckoutHeader();
        renderPaymentSummary();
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

  function saveQuantityReuse(eachElement) {
    const { productId } = eachElement.dataset;
    let quantityInput = document.querySelector(`.js-quantity-input-${productId}`);

    let quantity = Number(quantityInput.value);

    if (quantity >= 1 && quantity <= 100) {
      cart.updateQuantity(productId, quantity);

      document.querySelector(`.js-quantity-label-${productId}`)
        .innerHTML = quantity;

      quantityInput.value = '';

      document.querySelector(`.error-quantity-input-${productId}`)
        .innerHTML = '';
    } else {
      document.querySelector(`.error-quantity-input-${productId}`)
        .innerHTML = 'Invalid quantity please input the number 1 to 100';
    }

    renderCheckoutHeader();
    renderPaymentSummary();

    const containProduct = document.querySelector(`.js-cart-item-container-${productId}`);

    containProduct.classList.remove('is-editing-quantity');
  }

  document.querySelectorAll('.js-save-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        saveQuantityReuse(link);
      });
    });

  document.querySelectorAll(`.quantity-input`)
    .forEach((input) => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          saveQuantityReuse(input);
        }
      });
    });

  document.querySelectorAll('.js-delivery-options')
    .forEach((option) => {
      option.addEventListener('click', () => {
        const { productId, deliveryOptionId } = option.dataset;
        console.log(productId)
        cart.updateDelivery(productId, deliveryOptionId);
        renderOrderSummary();
        renderPaymentSummary();
      });

    });
}