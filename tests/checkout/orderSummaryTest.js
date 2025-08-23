import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';
import { cart } from '../../data/cart-class.js';
import { loadProducts, loadProductsFetch } from "../../data/products.js";

describe('test suite: renderOrderSummary', () => {
  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    })
  })
 
  beforeEach(() => {
    spyOn(localStorage, 'setItem')
    document.querySelector('.js-test-container').innerHTML = `
      <div class="checkout-header js-checkout-header"></div>
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
    `;

    cart.cartItems = [{
      productId: product1,
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: product2,
      quantity: 1,
      deliveryOptionId: '2'
    }];

    renderOrderSummary();
  })

  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = ``;
  })

  it('displays the cart', () => {
    expect(
      document.querySelectorAll('.js-test-cart-item-container').length
    ).toEqual(2)

    expect(
      document.querySelector(`.js-test-product-quantity-${product1}`).innerText
    ).toContain('Quantity: 2')
    expect(
      document.querySelector(`.js-test-product-quantity-${product2}`).innerText
    ).toContain('Quantity: 1')
  })

  it('removes a product', () => {
    document.querySelector(`.js-test-delete-link-${product1}`).click();
    expect(
      document.querySelectorAll('.js-test-cart-item-container').length
    ).toEqual(1)
    expect(
      document.querySelector(`.js-cart-item-container-${product1}`)
    ).toEqual(null)
    expect(
      document.querySelector(`.js-cart-item-container-${product2}`)
    ).not.toEqual(null)
    expect(cart.cartItems.length).toEqual(1)
    expect(cart.cartItems[0].productId).toEqual(product2)
  })

  it('displays the product name', () => {
    expect(
      document.querySelector(`.js-test-product-name-${product1}`).innerText
    ).toContain('Black and Gray Athletic Cotton Socks - 6 Pairs')

    expect(
      document.querySelector(`.js-test-product-name-${product2}`).innerText
    ).toContain('Intermediate Size Basketball')
  })

  it('displays the product prices', () => {
    expect(
      document.querySelector(`.js-test-product-price-${product1}`).innerText
    ).toContain('$10.90')

    expect(
      document.querySelector(`.js-test-product-price-${product2}`).innerText
    ).toContain('$20.95')
  })

  it('updating the delivery options', () => {
    document.querySelector(`.js-test-delivery-option-${product1}-3`).click();
    expect(
      document.querySelector(`.js-test-delivery-option-input-${product1}-3`).checked
    ).toEqual(true)
    expect(cart.cartItems.length).toEqual(2)
    expect(cart.cartItems[0].productId).toEqual(product1)
    expect(cart.cartItems[0].deliveryOptionId).toEqual('3')

    expect(
      document.querySelector('.js-test-payment-summary-shipping').innerText
    ).toEqual('$14.98');
    expect(
      document.querySelector('.js-test-payment-summary-total').innerText
    ).toEqual('$63.50');
  })
})