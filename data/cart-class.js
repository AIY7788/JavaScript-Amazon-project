import {invalidDeliveryOptionId} from './deliveryOptions.js';

class Cart {
  cartItems;
  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.loadFromLocalStorage();
  }  

  loadFromLocalStorage() {
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));

    if (!this.cartItems) {
      this.cartItems = [{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }, {
        productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionId: '2'
      }];
    }
  }

  saveToLocalstorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  updateCartQuantityAll() {
    let cartQuantity = 0;

    this.cartItems.forEach((item) => {
      cartQuantity += item.quantity;
    });

    return cartQuantity;
  }

  addToCart(productId) {
    let matchingItem;

    const selectorQuantity = document.querySelector(`.js-selector-quantity-${productId}`);
    const quantity = selectorQuantity ? Number(selectorQuantity.value) : 1;

    this.cartItems.forEach(item => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += quantity;
    } else {
      this.cartItems.push({
        productId,
        quantity,
        deliveryOptionId: '1'
      });
    }

    this.saveToLocalstorage();
  }

  removeCartItem(productId) {
    const newCart = [];
    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);

      }
    });
    this.cartItems = newCart;

    this.saveToLocalstorage();
  }

  updateQuantity(productId, newQuantity) {
    let matchingItem;
    this.cartItems.forEach((item) => {
      if (item.productId === productId) {
        matchingItem = item;
      }
    });
    matchingItem.quantity = newQuantity;

    this.saveToLocalstorage();
  };

  updateDelivery(productId, deliveryOptionId) {
    let matchingItem;
    this.cartItems.forEach((item) => {
      if (item.productId === productId) {
        matchingItem = item;
      }
    });

    if (!matchingItem) {
      return;
    }

    if (invalidDeliveryOptionId(deliveryOptionId)) {
      return;
    }

    matchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToLocalstorage();
  }
  
}

export async function loadCartFetch (params) {
  const promise = await fetch('https://supersimplebackend.dev/cart')
    .then((response) => response.text())
    .then((data) => {
      console.log(data);
    });  
  
  return promise;
}

export async function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => { 
    console.log(xhr.response);

    //fun();
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}

export const cart = new Cart('cart-oop');
const businessCart = new Cart('business-oop');