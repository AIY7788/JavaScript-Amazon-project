import { cart } from '../data/cart-class.js';
import { products, loadProductsFetch} from '../data/products.js';

async function loadPage() {
  await loadProductsFetch();
  renderProductsGrid();
}
loadPage();

function renderProductsGrid() {
  if (cart.updateCartQuantityAll() === 0) {
    document.querySelector('.js-cart-quantity')
      .innerHTML = '';
  } else {
    document.querySelector('.js-cart-quantity')
      .innerHTML = cart.updateCartQuantityAll();
  }

  const url = new URL(window.location.href);
  const searchParams = url.searchParams.get('search');

  let filteredProducts = products;

  if (searchParams) {
    const search = searchParams.toLowerCase()
    filteredProducts = products.filter((product) => {
      const name = product.name;
      const nameLowerCase = name.toLowerCase();
      return nameLowerCase.includes(search) || product.keywords.includes(search);
    });
  }


  let productHTML = '';
  filteredProducts.forEach(product => {
    productHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src="${product.getStars()}">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          ${product.getPrice()}
        </div>

        <div class="product-quantity-container">
          <select class="js-selector-quantity-${product.id}">
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        ${product.extraInfoHTML()}

        <div class="product-spacer"></div>

        <div class="added-to-cart js-added-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary"
        data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;
  });

  document.querySelector('.js-products-grid').innerHTML = productHTML;

  document.querySelectorAll('.add-to-cart-button').forEach((button) => {
    let addedMessageTimeoutId;
    button.addEventListener('click', () => {
      const { productId } = button.dataset;
      
      cart.addToCart(productId);

      document.querySelector('.js-cart-quantity')
      .innerHTML = cart.updateCartQuantityAll();

      let addedMessage = document.querySelector(`.js-added-${productId}`);

      addedMessage.classList.add('added-to-cart-visible');
      
      if(addedMessageTimeoutId){
        clearTimeout(addedMessageTimeoutId);
      }

      let timeoutId = setTimeout(() => {
        addedMessage.classList.remove('added-to-cart-visible');  
      }, 2000);

      addedMessageTimeoutId = timeoutId;
    })
    
  });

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