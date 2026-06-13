// console.log("Products.js loaded");

// https://fakestoreapi.com/products

const fetchProducts = async () => {
  const products = await fetch("https://fakestoreapi.com/products");
  const productsData = await products.json();
  mapProducts(productsData);
};

fetchProducts();

let productsSection = document.getElementById("productsSection");

const mapProducts = (productsData) => {

  // ✅ ONLY FIRST 6 PRODUCTS
  let sixProducts = productsData.slice(0, 6);

  for (let i = 0; i < sixProducts.length; i++) {
    productsSection.innerHTML += `
      <div class="product-card">

        <div class="card-header">
          <img 
            src="${sixProducts[i].image}" 
            alt="Product Image"
            class="product-img"
          />
        </div>

        <div class="card-body">

          <h2 class="name">
            ${sixProducts[i].title}
          </h2>

          <p class="price">
            $${sixProducts[i].price}
          </p>

          <p class="category">
            ${sixProducts[i].category}
          </p>

          <p class="bio">
            ${sixProducts[i].description.substring(0, 90)}...
          </p>

          <div class="stats">
            <div class="stat">
              <h3>⭐ ${sixProducts[i].rating.rate}</h3>
              <p>Rating</p>
            </div>

            <div class="stat">
              <h3>${sixProducts[i].rating.count}</h3>
              <p>Reviews</p>
            </div>

            <div class="stat">
              <h3>ID ${sixProducts[i].id}</h3>
              <p>Product ID</p>
            </div>
          </div>

          <a href="#" class="btn">Buy Now</a>
        </div>

      </div>
    `;
  }
};