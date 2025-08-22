import {cart} from '../../data/cart-class.js';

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
    cart.loadFromLocalStorage();

    cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }]));
  });

  it('adds a new product to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    cart.loadFromLocalStorage();

    cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }]));
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(1);
  })
})

describe('test suite: removeFromCart', () => { 
  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const product3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e';

  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    cart.cartItems = [{
      productId: product1,
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: product2,
      quantity: 1,
      deliveryOptionId: '2'
    }];
  })

  it('remove a productId that is in the cart', () => {
    cart.removeCartItem(product1);
    cart.removeCartItem(product2);
    expect(cart.cartItems.length).toEqual(0);
    expect(cart.cartItems.productId).toEqual(undefined);
    expect(localStorage.setItem).toHaveBeenCalledTimes(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop', JSON.stringify([]));
  })

  it("does nothing if product isn't in the cart", () => {
    cart.removeCartItem(product3);
    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].productId).toEqual(product1);
    expect(cart.cartItems[1].productId).toEqual(product2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop', JSON.stringify([{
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

    cart.cartItems = [
      { productId: product1, quantity: 2, deliveryOptionId: '1' },
    ];
  })

  it('updates the delivery option', () => {
    cart.updateDelivery(product1, '3')
    expect(cart.cartItems.length).toEqual(1)
    expect(cart.cartItems[0].productId).toEqual(product1)
    expect(cart.cartItems[0].quantity).toEqual(2)
    expect(cart.cartItems[0].deliveryOptionId).toEqual('3')
    expect(localStorage.setItem).toHaveBeenCalledTimes(1)
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop', JSON.stringify([
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '3'
      }])
    )
  })

  it('does nothing if the product is not in the cart', () => { 
    cart.updateDelivery(product2, '2')
    expect(cart.cartItems.length).toEqual(1)
    expect(cart.cartItems[0].productId).toEqual(product1)
    expect(cart.cartItems[0].quantity).toEqual(2)
    expect(cart.cartItems[0].deliveryOptionId).toEqual('1')
    expect(localStorage.setItem).toHaveBeenCalledTimes(0)
    expect(localStorage.setItem).not.toHaveBeenCalledWith('cart-oop', JSON.stringify([
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }])
    )
  })

  it('does nothing if the delivery option is invalid', () => {
    cart.updateDelivery(product1, 'invalid-option')
    expect(cart.cartItems.length).toEqual(1)
    expect(cart.cartItems[0].productId).toEqual(product1)
    expect(cart.cartItems[0].quantity).toEqual(2)
    expect(cart.cartItems[0].deliveryOptionId).toEqual('1')
    expect(localStorage.setItem).toHaveBeenCalledTimes(0)
    expect(localStorage.setItem).not.toHaveBeenCalledWith('cart-oop', JSON.stringify([
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }])
    )
  })
})