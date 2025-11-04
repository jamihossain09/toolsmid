// ----------------- helpers.js -----------------
// Utility functions

function saveCart() {
  localStorage.setItem('smartshop_cart', JSON.stringify(cart));
}

function saveBalance() {
  localStorage.setItem('smartshop_balance', String(balance));
}

function formatPrice(n) {
  return Number(n).toFixed(2);
}

function capitalize(str) {
  return str && str.length ? str[0].toUpperCase() + str.slice(1) : '';
}

function mapCategory(apiCategory) {
  apiCategory = (apiCategory || '').toLowerCase();
  if (apiCategory.includes('electronics')) return 'gadgets';
  if (['men','women','clothing','jewelery','jewelry'].some(c => apiCategory.includes(c))) return 'fashion';
  return 'home';
}

function renderStars(n) {
  const full = Math.floor(n || 0);
  let html = '';
  for (let i = 0; i < 5; i++) html += i < full ? '★' : '☆';
  return html;
}
