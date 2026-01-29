// Cart State
let cart = JSON.parse(localStorage.getItem('pizza-cart')) || [];

// DOM Elements
const cartBtn = document.getElementById('cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.querySelector('.close-cart');
const checkoutBtn = document.querySelector('.checkout-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalCount = document.getElementById('cart-count');
const cartTotalCountHeader = document.getElementById('cart-total-count');
const subtotalEl = document.getElementById('subtotal-price');
const totalEl = document.getElementById('total-price');

// Event Listeners
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeCart();
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some delicious pizza first.");
        return;
    }

    // Simulate Checkout Process
    if (confirm(`Total amount is ${totalEl.innerText}. Confirm Order?`)) {
        alert("Thank you! Your order has been placed successfully. 🍕");
        cart = [];
        saveCart();
        updateCartUI();
        closeCart();
    }
});

// Initial Update
updateCartUI();

// Core Functions
function addToCart(id) {
    const pizza = PIZZAS.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...pizza, qty: 1 });
    }

    saveCart();
    updateCartUI();
    openCart(); // Optional: open cart when added
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function updateQty(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) removeFromCart(id);
        else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('pizza-cart', JSON.stringify(cart));
}

function openCart() {
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartOverlay.classList.remove('open');
    document.body.style.overflow = 'auto';
}

function updateCartUI() {
    // Update Counts
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    cartTotalCount.innerText = totalQty;
    cartTotalCountHeader.innerText = `(${totalQty})`;

    // Calculate Prices
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const delivery = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + delivery;

    subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
    totalEl.innerText = `$${total.toFixed(2)}`;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Your cart is empty.</p>
                <button class="btn btn-sm btn-primary" onclick="closeCart()">Start Ordering</button>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
                    <div class="qty-controls">
                        <button onclick="updateQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
}
