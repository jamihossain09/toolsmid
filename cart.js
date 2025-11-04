// ----------------- cart.js -----------------
// Cart management

const cartCount = document.getElementById('cartCount');
const cartDropdown = document.getElementById('cartDropdown');
const cartItemsEl = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const deliveryEl = document.getElementById('delivery');
const shippingEl = document.getElementById('shipping');
const discountEl = document.getElementById('discount');
const totalEl = document.getElementById('total');
const balanceEl = document.getElementById('balance');
const addMoneyBtn = document.getElementById('addMoney');
const applyCouponBtn = document.getElementById('applyCoupon');
const couponInput = document.getElementById('couponInput');
const checkoutBtn = document.getElementById('checkoutBtn');

function updateBalanceUI() {
  if (isNaN(balance)) balance = 0;
  balanceEl.innerHTML = `Balance: <strong>${formatPrice(balance)} BDT</strong>`;
}

function calculateCart() {
  const items = Object.values(cart);
  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const delivery = items.length ? 50 : 0;
  const shipping = items.length ? (subtotal > 2000 ? 0 : 100) : 0;
  const discountPercent = Number(discountEl.dataset.value || 0);
  const discountAmount = subtotal * discountPercent / 100;
  const total = subtotal + delivery + shipping - discountAmount;

  subtotalEl.textContent = formatPrice(subtotal);
  deliveryEl.textContent = formatPrice(delivery);
  shippingEl.textContent = formatPrice(shipping);
  discountEl.textContent = formatPrice(discountAmount);
  totalEl.textContent = formatPrice(total);

  return { subtotal, delivery, shipping, discountAmount, total };
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  const items = Object.values(cart);
  cartCount.textContent = items.reduce((c, i) => c + i.qty, 0) || 0;

  if (!items.length) {
    cartItemsEl.innerHTML = '<div class="text-sm text-slate-400">Cart is empty.</div>';
    calculateCart();
    return;
  }

  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'flex items-center gap-2 py-2 border-b border-slate-800';
    div.innerHTML = `
      <img src="${item.image}" class="w-12 h-12 object-contain rounded" />
      <div class="flex-1 text-sm">
        <div class="text-slate-200">${item.title}</div>
        <div class="text-xs text-slate-400">${formatPrice(item.price)} BDT × ${item.qty}</div>
      </div>
      <div class="flex flex-col gap-1">
        <button data-id="${item.id}" class="increase text-xs px-2 py-1 bg-slate-700 rounded">+</button>
        <button data-id="${item.id}" class="decrease text-xs px-2 py-1 bg-slate-700 rounded">-</button>
      </div>
    `;
    cartItemsEl.appendChild(div);
  });

  // Attach quantity buttons
  cartItemsEl.querySelectorAll('.increase').forEach(btn => btn.addEventListener('click', e => {
    const id = e.target.dataset.id;
    cart[id].qty++;
    saveCart();
    renderCart();
    if (calculateCart().total > balance) alert('Warning: total exceeds your balance.');
  }));
  cartItemsEl.querySelectorAll('.decrease').forEach(btn => btn.addEventListener('click', e => {
    const id = e.target.dataset.id;
    cart[id].qty--;
    if (cart[id].qty <= 0) delete cart[id];
    saveCart();
    renderCart();
  }));

  calculateCart();
}

// Add money
addMoneyBtn.addEventListener('click', () => {
  balance += 1000;
  saveBalance();
  updateBalanceUI();
});

// Apply coupon
applyCouponBtn.addEventListener('click', () => {
  const code = couponInput.value.trim().toUpperCase();
  if (code === 'SMART10') {
    discountEl.dataset.value = 10;
    alert('SMART10 applied: 10% discount');
  } else {
    discountEl.dataset.value = 0;
    alert('Invalid coupon');
  }
  calculateCart();
});

// Checkout
checkoutBtn.addEventListener('click', () => {
  const { total } = calculateCart();
  if (total > balance) { alert('Insufficient balance.'); return; }
  if (confirm(`Confirm purchase for ${formatPrice(total)} BDT?`)) {
    balance -= total;
    saveBalance();
    cart = {};
    saveCart();
    renderCart();
    updateBalanceUI();
    alert('Purchase successful!');
  }
});

// Toggle cart dropdown
document.getElementById('cartBtn').addEventListener('click', () => {
  cartDropdown.classList.toggle('hidden');
  document.getElementById('cartBtn').setAttribute('aria-expanded', String(!cartDropdown.classList.contains('hidden')));
});
