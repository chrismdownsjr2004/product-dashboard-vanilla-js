const API_URL = "https://www.course-api.com/javascript-store-products";

function fetchProductsThen() {
  fetch(API_URL)
    .then(function (response) {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(function (data) {
      if (!Array.isArray(data)) {
        throw new Error("Data is not an array");
      }
      data.forEach(function (product) {
        console.log(product.fields.name);
      });
    })
    .catch(function (error) {
      console.log("Error fetching products:", error.message);
    });
}

async function fetchProductsAsync() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const products = await response.json();
    if (!Array.isArray(products)) {
      throw new Error("Data is not an array");
    }
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}

function displayProducts(products) {
  const container = document.querySelector("#product-container");
  container.innerHTML = "";
  const firstFive = products.slice(0, 5);

  firstFive.forEach(function (product) {
    const name = product.fields.name;
    const image = product.fields.images[0].url;
    const price = product.fields.price;

    const card = document.createElement("div");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = image;
    img.alt = name;

    const productName = document.createElement("h2");
    productName.textContent = name;

    const productPrice = document.createElement("p");
    productPrice.textContent = `$${(price / 100).toFixed(2)}`;

    card.appendChild(img);
    card.appendChild(productName);
    card.appendChild(productPrice);
    container.appendChild(card);
  });
}

function handleError(error) {
  console.log(`An error occurred: ${error.message}`);
  const container = document.querySelector("#product-container");
  container.innerHTML = `<p class="error-message">Failed to load products. Please try again later.</p>`;
}

fetchProductsThen();
fetchProductsAsync();