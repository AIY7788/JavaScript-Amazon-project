export const cart = [];

export function addToCart(productId) {
  let matchingItem;

  let selectorQuantity = document.querySelector(`.js-selector-quantity-${productId}`).value;
  let quantity = parseInt(selectorQuantity);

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
      quantity
    });
  }
}