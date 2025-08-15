const products = [
    { id: 1, name: "Cool T-shirt", price: 29.99, image: "images/product-image.jpg" },
    { id: 2, name: "Stylish Jeans", price: 59.99, image: "images/stylish-jeans.jpg" },
    { id: 3, name: "Leather Jacket", price: 120.00, image: "images/leather-jacket.jpg" },
    { id: 4, name: "Running Shoes", price: 85.50, image: "images/running-shoes.jpg" },
    { id: 5, name: "Bagpack", price: 75.00, image: "images/bagpack.jpg" },
    { id: 6, name: "Hat", price: 50.00, image: "images/hat.jpg" },
    { id: 7, name: "Sandals", price: 40.00, image: "images/sandals.jpg" }
];

let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalSpan = document.getElementById('cart-total');
const checkoutBtn = document.querySelector('.checkout-btn');
const clearCartBtn = document.querySelector('.clear-cart-btn');

function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

function renderCart() {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            const product = products.find(p => p.id == item.id);
            if (!product) return; 

            const cartItemDiv = document.createElement('div');
            cartItemDiv.classList.add('cart-item');
            
            const subtotal = item.price * item.quantity;
            total += subtotal;

            cartItemDiv.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${product.name}</h4>
                    <p class="cart-item-price">$${product.price.toFixed(2)} x ${item.quantity}</p>
                    <p class="cart-item-subtotal">Subtotal: $${subtotal.toFixed(2)}</p>
                    <button class="remove-from-cart-btn" data-product-id="${item.id}">Remove</button>
                </div> 
                `;
            cartItemsContainer.appendChild(cartItemDiv);
        });
    }

    cartTotalSpan.textContent = total.toFixed(2);
}

function clearCart() {
    localStorage.removeItem('shoppingCart');
    cart = [];
    alert('Cart has been cleared.');
    renderCart();
}

if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-from-cart-btn')) {
            const productIdToRemove = e.target.dataset.productId;
            cart = cart.filter(item => item.id != productIdToRemove);
            saveCart();
            renderCart();
        }
    });
}

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            alert('Thank you for your purchase!');
            clearCart();
        } else {
            alert('Your cart is empty!');
        }
    });
}

if (clearCartBtn) {
    clearCartBtn.addEventListener('click', clearCart);
}

document.addEventListener('DOMContentLoaded', renderCart);