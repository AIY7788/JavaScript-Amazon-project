import { renderOrderSummary } from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { renderCheckoutHeader } from './checkout/checkoutHeader.js';
import { loadProductsFetch } from "../data/products.js";
import { loadCart, loadCartFetch } from '../data/cart-class.js';
//import '../data/cart-class.js';
//import '../data/car.js';
//import '../data/backend-practice.js';



async function loadPage() { 
  try {
    //throw 'error1'

    //await loadProductsFetch();

    //await loadCartFetch();

    //await loadCart();

    await Promise.all([
      loadProductsFetch(),// Using fetch to load products
      loadCartFetch()// Using fetch to load cartItems

      //loadCart() // Using XMLHttpRequest to load cartItems

    ])

    /*
    const value = await new Promise((resolve, reject) => {
      //throw 'error2'
      loadCart(() => {
        //reject('error message'); // if we need to pass some error message. reject is used to handle errors
        resolve('value1'); // if we need to pass some value
      });
    });
    */
    
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();

  } catch (error) {
    console.log('Error fetching :', error);
  }
  
}
loadPage();

/*
Promise.all([
  loadProductsFetch(),// Using fetch to load products

  
  new Promise((resolve) => {
    loadProducts(() => {
      resolve();
    });
  }),
  

  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })

]).then(() => {
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
})
*/ 

/*
new Promise((resolve) => {
  loadProducts(() => { 
    resolve();
  });
}).then(() => {
  return new Promise((resolve) => {
    loadCart(() => { 
      resolve();
    });
  })
}).then(() => {
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
})
*/ 

/*
loadProducts(() => {
  loadCart(() => { 
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary(); 
  });
});
*/