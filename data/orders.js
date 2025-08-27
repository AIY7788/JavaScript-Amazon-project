export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) { 
  orders.unshift(order);
  saveOrdersToLocalStorage();
}

function saveOrdersToLocalStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}