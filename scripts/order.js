import { orders, addOrder } from '../data/orders.js';
import { getProduct, loadProductsFetch } from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import { cart } from '../data/cart-class.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';


async function loadPage() {
  await loadProductsFetch();
  renderOrderPlaced();
}
loadPage();

function renderOrderPlaced() {
  renderOrderHeader();

  let orderHTML = '';
  orders.forEach((order) => {

    const products = order.products;
    const isoString = order.orderTime;
    const date = dayjs(isoString);
    const dateString = date.format('MMMM D');

    let matchingItem;

    let productDetailsHTml = '';
    products.forEach((product) => {
      const productId = product.productId;
      matchingItem = getProduct(productId);

      const isoString = product.estimatedDeliveryTime;
      const date = dayjs(isoString);
      const dateString = date.format('MMMM D');

      productDetailsHTml += `
        <div class="product-image-container">
          <img src="${matchingItem.image}">
        </div>

        <div class="product-details">
          <div class="product-name">
            ${matchingItem.name}
          </div>
          <div class="product-delivery-date">
            Arriving on: ${dateString}
          </div>
          <div class="product-quantity">
            Quantity: ${product.quantity}
          </div>
          <button class="buy-again-button button-primary js-buy-again" data-product-id="${matchingItem.id}">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions">
          <a href="tracking.html?orderId=${order.id}&productId=${productId}">
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
        </div>
      `
      
    })

    orderHTML += `
    <div class="order-container">

      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>${dateString}</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>$${formatCurrency(order.totalCostCents)}</div>
          </div>
        </div>

        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
      </div>

      <div class="order-details-grid">
        ${productDetailsHTml}
      </div>
    </div>`;
  })

  document.querySelector('.js-orders-grid')
    .innerHTML = orderHTML;
  
  document.querySelectorAll('.js-buy-again')
    .forEach((button) => {
      button.addEventListener('click', async () => {
        const { productId } = button.dataset;
        cart.addToCart(productId);

        const response = await fetch('https://supersimplebackend.dev/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            cart: [{
              productId,
              quantity:1,
              deliveryOptionId: '1'
            }]
          })
        })
  
        const orders = await response.json();
        
        addOrder(orders);

        renderOrderHeader();
        renderOrderPlaced();
      })
  })
    
  document.querySelector('.js-search-button')
    .addEventListener('click', () => {
      const inputSearch = document.querySelector('.js-search-bar').value;
      window.location.href = `amazon.html?search=${inputSearch}`;
    })

  document.querySelector('.js-search-bar')
    .addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const inputSearch = document.querySelector('.js-search-bar').value;
        window.location.href = `amazon.html?search=${inputSearch}`;
      }
    })
  
}

function renderOrderHeader() {
  document.querySelector('.js-cart-quantity')
    .innerHTML = `${cart.updateCartQuantityAll()}`
}
