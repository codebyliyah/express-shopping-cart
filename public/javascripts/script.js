// Load the cart as soon as the page opens
window.onload = loadCart;

async function loadCart() {
    const response = await fetch('/cart');
    const cart = await response.json();
    const cartList = document.getElementById('cart-list');

    cartList.innerHTML = ''; // Clear the UI list

    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        cartList.appendChild(li);
    });
}

async function addToCart(name, price) {
    await fetch('/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price })
    });
    loadCart(); // Refresh the list
}

async function clearCart() {
    await fetch('/cart/clear', { method: 'POST' });
    loadCart(); // Refresh the list
}