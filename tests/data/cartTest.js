import {
  cart,
  loadFromLocalStorage,
  addToCart,
  removeCartItem,
  updateDelivery
} from '../../data/cart.js';

describe('test suite: addToCart', () => {
  beforeEach(() => {
    spyOn(localStorage, 'setItem');
  })

  it('adds an exiting product to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });
    loadFromLocalStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }]));
  });

  it('adds a new product to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromLocalStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }]));
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
  })
})

describe('test suite: removeFromCart', () => { 
  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const product3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e'

  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }, {
        productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionId: '2'
      }]);
    })
    loadFromLocalStorage();
  })

  it('remove a productId that is in the cart', () => {
    removeCartItem(product1);
    removeCartItem(product2);
    expect(cart.length).toEqual(0);
    expect(cart.productId).toEqual(undefined);
    expect(localStorage.setItem).toHaveBeenCalledTimes(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([]));
  })

  it("does nothing if product isn't in the cart", () => {
    removeCartItem(product3);
    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual(product1);
    expect(cart[1].productId).toEqual(product2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }]));
  })
})

describe('test suite: updateDelivery', () => { 
  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }]);
    })
    loadFromLocalStorage();
  })

  it('updates the delivery option', () => {
    updateDelivery(product1, '3')
    expect(cart.length).toEqual(1)
    expect(cart[0].productId).toEqual(product1)
    expect(cart[0].quantity).toEqual(2)
    expect(cart[0].deliveryOptionId).toEqual('3')
    expect(localStorage.setItem).toHaveBeenCalledTimes(1)
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '3'
      }])
    )
  })

  it('does nothing if the product is not in the cart', () => { 
    updateDelivery(product2, '2')
    expect(cart.length).toEqual(1)
    expect(cart[0].productId).toEqual(product1)
    expect(cart[0].quantity).toEqual(2)
    expect(cart[0].deliveryOptionId).toEqual('1')
    expect(localStorage.setItem).toHaveBeenCalledTimes(0)
    expect(localStorage.setItem).not.toHaveBeenCalledWith('cart', JSON.stringify([
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }])
    )
  })

  it('does nothing if the delivery option is invalid', () => {
    updateDelivery(product1, 'invalid-option')
    expect(cart.length).toEqual(1)
    expect(cart[0].productId).toEqual(product1)
    expect(cart[0].quantity).toEqual(2)
    expect(cart[0].deliveryOptionId).toEqual('1')
    expect(localStorage.setItem).toHaveBeenCalledTimes(0)
    expect(localStorage.setItem).not.toHaveBeenCalledWith('cart', JSON.stringify([
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }])
    )
  })
})