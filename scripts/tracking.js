import { orders } from '../data/orders.js';
import { getProduct, loadProductsFetch } from '../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

async function loadPage() {
  await loadProductsFetch();
  
  orders.forEach((order) => {
    const url = new URL(window.location.href);
    const orderId = url.searchParams.get('orderId');

    if (orderId === order.id) {
      const products = order.products;

      products.forEach((product) => {
        const productId = url.searchParams.get('productId');
        const productIdInOrder = product.productId;
        const matchingProduct = getProduct(productIdInOrder);

        const isoString = product.estimatedDeliveryTime;
        const date = dayjs(isoString);
        const dateString = date.format('YYYY dddd, MMMM D');

        if (productIdInOrder === productId) {

          const now = dayjs();
          const orderTime = dayjs(order.orderTime);
          const deliveryTime = dayjs(product.estimatedDeliveryTime);    
          const percentProgress = ((now - orderTime) / (deliveryTime - orderTime)) * 100;

          //percentProgress = Math.min(Math.max(percentProgress, 0), 100);

          console.log(now - orderTime)
          console.log(deliveryTime - orderTime)
          console.log((now - orderTime) / (deliveryTime - orderTime))
          console.log(Math.round(percentProgress))
          console.log(percentProgress)


          document.querySelector('.js-main').innerHTML = `
          <div class="order-tracking">
            <a class="back-to-orders-link link-primary" href="orders.html">
              View all orders
            </a>

            <div class="delivery-date">
              Arriving on ${dateString}
            </div>

            <div class="product-info">
              ${matchingProduct.name}
            </div>

            <div class="product-info">
              Quantity: ${product.quantity}
            </div>

            <img class="product-image" src="${matchingProduct.image}">

            <div class="progress-labels-container">
              <div class="progress-label ${percentProgress >= 0 && percentProgress <= 49 ? 'current-status' : ''}">
                Preparing
              </div>
              <div class="progress-label ${percentProgress >= 50 && percentProgress <= 99 ? 'current-status' : ''}">
                Shipped
              </div>
              <div class="progress-label ${percentProgress >= 100 ? 'current-status' : ''}">
                Delivered
              </div>
            </div>

            <div class="progress-bar-container">
              <div class="progress-bar" style="width:${percentProgress}%"></div>
            </div>
          </div>
        `;

        }
        
      })
    }
  })
}
loadPage();



