import { cart } from '../../data/cart-class.js';
import { getProduct } from '../../data/products.js';
import { getDeliveryOption } from '../../data/deliveryOptions.js';
import { formatCurrency } from '../utils/money.js';
import { addOrder } from '../../data/orders.js';

export function renderPaymentSummary() {
  let productPriceCent = 0;
  let shippingPriceCent = 0;
  cart.cartItems.forEach(item => {
    const product = getProduct(item.productId)
    productPriceCent += product.priceCents * item.quantity;

    const deliveryOption = getDeliveryOption(item.deliveryOptionId);
    shippingPriceCent += deliveryOption.priceCents;

  });

  const totalBeforeTexCent = productPriceCent + shippingPriceCent;
  const texCent = totalBeforeTexCent * 0.1;
  const orderTotalCent = totalBeforeTexCent + texCent;

  const cartQuantity = cart.updateCartQuantityAll();
  
  const paymentSummaryHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${cartQuantity}):</div>
      <div class="payment-summary-money js-test-payment-summary-prices">
        $${formatCurrency(productPriceCent)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money js-test-payment-summary-shipping">
        $${formatCurrency(shippingPriceCent)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalBeforeTexCent)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">$${formatCurrency(texCent)}</div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money js-test-payment-summary-total">
        $${formatCurrency(orderTotalCent)}
      </div>
    </div>

    <button class="place-order-button button-primary js-place-order-button">
      Place your order
    </button>
  `;

  document.querySelector('.js-payment-summary')
    .innerHTML = paymentSummaryHTML;
  
  document.querySelector('.js-place-order-button')
    .addEventListener('click', async () => {
      if (cart.updateCartQuantityAll() === 0) {
        document.querySelector('.js-place-order-button')
          .innerHTML = 'Cart is empty'
        return;
      } else {
        const response = await fetch('https://supersimplebackend.dev/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            cart: cart.cartItems
          })
        })

        const orders = await response.json();

        addOrder(orders);

        window.location.href = 'orders.html';
      }
      
    });
}