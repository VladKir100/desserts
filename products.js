let cart = [];

function renderCart() {
    const panel = document.getElementById('cart');
    const titleQty = cart.reduce((s, i) => s + i.quantity, 0);

    if (cart.length === 0) {
        panel.innerHTML = `
            <h3 style="color: hsl(14, 86%, 42%); font-size:1.4rem; font-weight:800; margin-bottom:20px;">
                Your Cart (0)
            </h3>
            <div class="cart-empty">
                <img src="images/illustration-empty-cart.svg" alt="">
                <p>Your added items will appear here</p>
            </div>`;
        return;
    }

    const items = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <div class="cart-item-details">
                    <span class="cart-item-qty">${item.quantity}x</span>
                    <span class="cart-item-unit">@ $${item.price.toFixed(2)}</span>
                    <span class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeItem('${item.name}')">✕</button>
        </div>`).join('');

    panel.innerHTML = `
        <h3 style="color: hsl(14, 86%, 42%); font-size:1.4rem; font-weight:800; margin-bottom:20px;">
            Your Cart (${titleQty})
        </h3>
        ${items}
        <div class="cart-total">
            <span>Order Total</span>
            <span>$${getTotal().toFixed(2)}</span>
        </div>
        <div class="carbon-note">🌱 This is a <strong>carbon-neutral</strong> delivery</div>
        <button class="confirm-btn" onclick="openModal()">Confirm Order</button>`;
}

function updateCounterBtn(btn, name, quantity) {
    btn.className = 'counter-btn';
    btn.innerHTML = `
        <span onclick="event.stopPropagation(); decreaseItem('${name}')">−</span>
        ${quantity}
        <span onclick="event.stopPropagation(); increaseItem('${name}')">+</span>`;
}

function resetBtn(btn) {
    btn.className = '';
    btn.innerHTML = '<img src="images/icon-add-to-cart.svg" style="height:17px;width:auto;" alt=""> Add to Cart';
}

function addToCart(name, price) {
    let isThere = cart.find(item => item.name === name);
    if (!isThere) {
        cart.push({ name, price, quantity: 1 });
        isThere = cart.find(item => item.name === name);
    }
    const btn = document.getElementById(`btn-${name}`);
    btn.closest('.img-wrapper').classList.add('in-cart');
    updateCounterBtn(btn, name, isThere.quantity);
    renderCart();
}

function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
    const btn = document.getElementById(`btn-${name}`);
    btn.closest('.img-wrapper').classList.remove('in-cart');
    resetBtn(btn);
    renderCart();
}

function decreaseItem(name) {
    const thereIs = cart.find(item => item.name === name);
    const btn = document.getElementById(`btn-${name}`);
    if (thereIs.quantity > 1) {
        thereIs.quantity--;
        updateCounterBtn(btn, name, thereIs.quantity);
    } else {
        cart = cart.filter(item => item.name !== name);
        btn.closest('.img-wrapper').classList.remove('in-cart');
        resetBtn(btn);
    }
    renderCart();
}

function increaseItem(name) {
    const thereIs = cart.find(item => item.name === name);
    thereIs.quantity++;
    const btn = document.getElementById(`btn-${name}`);
    updateCounterBtn(btn, name, thereIs.quantity);
    renderCart();
}

function getTotal() {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function openModal() {

    const modal = document.getElementById('modalOverlay');
    const modalItems = document.getElementById('modalItems');
    const modalTotal = document.getElementById('modalTotal');

    modalItems.innerHTML = cart.map(item => `
        <div class="modal-item">
            <span>
                ${item.name} (${item.quantity}x)
            </span>

            <span>
                $${(item.price * item.quantity).toFixed(2)}
            </span>
        </div>
    `).join('');

    modalTotal.textContent = `$${getTotal().toFixed(2)}`;

    modal.style.display = 'flex';
}

function startNewOrder() {

    cart = [];

    renderCart();

    document.querySelectorAll('.counter-btn').forEach(btn => {
        btn.closest('.img-wrapper').classList.remove('in-cart');
        resetBtn(btn);
    });

    document.getElementById('modalOverlay').style.display = 'none';
}