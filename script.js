// script.js
// script.js
const cartItems = [];
const cartList = document.getElementById('cart-items');
const totalElement = document.getElementById('total');
const productsSection = document.getElementById('products');
const cartSection = document.getElementById('cart');
const contactSection = document.getElementById('contact');
const heroSection = document.getElementById('hero');

function showSection(section) {
    heroSection.style.display = 'none';
    productsSection.style.display = 'none';
    cartSection.style.display = 'none';
    contactSection.style.display = 'none';
    section.style.display = 'block';
}

function loadProducts() {
    showSection(productsSection);
}

function loadCart() {
    showSection(cartSection);
}

function loadontact() {
    showSection(contactSection);
}

document.addEventListener('DOMContentLoaded', function() {
    showSection(heroSection); // Show hero section on page load.
});

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);
        cartItems.push({ name, price });
        updateCart();
        showSection(cartSection); //show cart after adding an item.
    });
});

function updateCart() {
    cartList.innerHTML = '';
    let total = 0;
    cartItems.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - ₹${item.price}`;
        cartList.appendChild(li);
        total += item.price;
    });
    totalElement.textContent = `Total : ₹${total}`;
}

document.getElementById('checkout').addEventListener('click', () => {
    if (cartItems.length > 0) {
        alert("Checkout functionality is not implemented in this demo. Your order has been placed virtually. Total: ₹" + totalElement.textContent.slice(7));
        cartItems.length = 0;
        updateCart();
    } else {
        alert("Your cart is empty!");
    }
});