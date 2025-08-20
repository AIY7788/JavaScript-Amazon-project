import {invalidDeliveryOptionId} from './deliveryOptions.js';

export let cart;  

loadFromLocalStorage();

export function loadFromLocalStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    cart = [{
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

function saveToLocalstorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function updateCartQuantityAll() {
  let cartQuantity = 0;

  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });

  return cartQuantity;
}

export function addToCart(productId) {
  let matchingItem;

  let selectorQuantity = document.querySelector(`.js-selector-quantity-${productId}`);
  let quantity = selectorQuantity ? Number(selectorQuantity.value) : 1;

  cart.forEach(item => {
    if (productId === item.productId) {
      matchingItem = item;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({
      productId,
      quantity,
      deliveryOptionId:'1'
    });
  }

  saveToLocalstorage();
}

export function removeCartItem(productId) {
  const newCart = [];
  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
      
    }
  });
  cart = newCart;

  saveToLocalstorage();
}

export function updateQuantity(productId, newQuantity) {
  let matchingItem;
  cart.forEach((item) => {
    if (item.productId === productId) {
      matchingItem = item;
    }
  });
  matchingItem.quantity = newQuantity;

  saveToLocalstorage();
}

export function updateDelivery(productId , deliveryOptionId) {
  let matchingItem;
  cart.forEach((item) => {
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

  saveToLocalstorage();
}