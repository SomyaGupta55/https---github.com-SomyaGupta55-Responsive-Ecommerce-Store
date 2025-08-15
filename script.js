const products = [
    { id: 1, name: "Cool T-shirt", price: 29.99, image: "t shirt.webp", description: "This is a detailed description of the Cool T-shirt. It's made of high-quality materials and designed for comfort and durability." },
    { id: 2, name: "Stylish Jeans", price: 59.99, image: "jeans.webp", description: "These stylish jeans are perfect for any occasion. They offer a great fit and are made from premium denim that will last for years." },
    { id: 3, name: "Watch", price: 120.00, image: "watch.webp", description: "A classic watch that never goes out of style" },
    { id: 4, name: "Running Shoes", price: 85.50, image: "shoes.webp", description: "Engineered for performance, these running shoes provide exceptional support and cushioning. Perfect for your daily run or a casual day out." },
    { id: 5, name: "Bagpack", price: 75.00, image: "bagpack.webp", description: "A spacious and durable backpack for all your adventures." },
    { id: 6, name: "Hat", price: 50.00, image: "hat.jpeg", description: "Stylish hat that offers UV protection and a comfortable fit." },
    { id: 7, name: "Sandals", price: 40.00, image: "sandals.webp", description: "Comfortable sandals perfect for summer outings." }
];

let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

function addToCart(productId) {
    const existingProduct = cart.find(item => item.id == productId);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {

        const productToAdd = products.find(product => product.id == productId);
        if (productToAdd) {
            cart.push({ ...productToAdd, quantity: 1 });
        }
    }
    saveCart();
    alert('Product added to cart!');
}

const productGrid = document.getElementById('product-grid-container');
const productDetailContainer = document.getElementById('product-detail-container');

function displayProducts() {
    if (!productGrid) return;
    productGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3 class="product-name"><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
        `;
        productGrid.appendChild(productCard);
    });

    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productId = e.target.dataset.productId;
            addToCart(productId);
        }
    });
}

function displayProductDetail() {
    if (!productDetailContainer) return;
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = products.find(p => p.id == productId);

    if (!product) {
        productDetailContainer.innerHTML = '<h2>Product not found.</h2>';
        return;
    }

    document.getElementById('product-page-title').textContent = product.name;
    productDetailContainer.innerHTML = `
        <div class="product-detail-grid">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info-container">
                <h1 class="product-name">${product.name}</h1>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-description">
                    <p>${product.description}</p>
                </div>
                <div class="add-to-cart-section">
                    <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        </div>
    `;

    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            addToCart(product.id);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    displayProductDetail();
});