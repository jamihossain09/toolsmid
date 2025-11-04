// ----------------- products.js -----------------
// Fetch, filter, sort, and render products

const productGrid = document.getElementById('productGrid');
const displayInfo = document.getElementById('displayInfo');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const showAllBtn = document.getElementById('showAllBtn');
const categoryButtons = document.querySelectorAll('.cat-btn');

// Render products into DOM
function renderProducts(list) {
  productGrid.innerHTML = '';
  if (!list.length) {
    productGrid.innerHTML = '<div class="col-span-full text-sm text-slate-400">No products found.</div>';
    return;
  }
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'bg-gradient-to-b from-[rgba(255,255,255,0.02)] to-transparent p-4 rounded-2xl flex flex-col card-hover';
    card.innerHTML = `
      <div class="flex-1">
        <img src="${p.image}" class="w-full h-40 object-contain mb-3" />
        <h4 class="text-sm font-semibold mb-1 line-clamp-2 text-slate-100">${p.title}</h4>
        <div class="text-xs text-slate-400 mb-2">Rating: ${p.rating?.rate || 'N/A'}</div>
      </div>
      <div class="mt-auto flex items-center justify-between">
        <div class="font-bold text-slate-100">${formatPrice(p.price)} BDT</div>
        <div class="flex items-center gap-2">
          <button data-id="${p.id}" class="addToCart px-3 py-1 bg-[color:var(--accent)] text-white text-sm rounded">Add</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });

  // Add to cart functionality
  document.querySelectorAll('.addToCart').forEach(btn => btn.addEventListener('click', e => {
    const id = e.target.dataset.id;
    const product = products.find(x => String(x.id) === String(id));
    if (!product) return;
    if (cart[id]) cart[id].qty++;
    else cart[id] = { id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 };
    saveCart();
    renderCart();
    if (calculateCart().total > balance) alert('Warning: total exceeds your balance.');
  }));
}

// Update display info text
function updateDisplayInfo(count) {
  if (selectedCategory === 'all') {
    displayInfo.textContent = showAllFlag ? `all ${products.length} products` : `first ${initialHalf.length} of ${products.length}`;
  } else {
    const totalCat = products.filter(p => p.myCategory === selectedCategory).length;
    displayInfo.textContent = `${count} of ${totalCat} in ${capitalize(selectedCategory)}`;
  }
}

// Apply filters, search, and sort
function applyFiltersAndRender() {
  let filtered = [...products];

  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    filtered = filtered.filter(p => (p.title || '').toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q) || (p.myCategory || '').toLowerCase().includes(q));
  }

  if (selectedCategory !== 'all') filtered = filtered.filter(p => p.myCategory === selectedCategory);
  else if (!showAllFlag) filtered = initialHalf.slice();

  if (currentSort === 'low') filtered.sort((a, b) => a.price - b.price);
  if (currentSort === 'high') filtered.sort((a, b) => b.price - a.price);

  renderProducts(filtered);
  updateDisplayInfo(filtered.length);
}

// Event listeners
searchInput.addEventListener('input', e => { currentSearch = e.target.value || ''; applyFiltersAndRender(); });
sortSelect.addEventListener('change', e => { currentSort = e.target.value; applyFiltersAndRender(); });
showAllBtn.addEventListener('click', () => { showAllFlag = true; selectedCategory = 'all'; categoryButtons.forEach(b => b.classList.remove('bg-[color:var(--accent)]','text-white')); const allBtn = document.querySelector('.cat-btn[data-cat="all"]'); if(allBtn) allBtn.classList.add('bg-[color:var(--accent)]','text-white'); applyFiltersAndRender(); });
categoryButtons.forEach(btn => btn.addEventListener('click', e => {
  categoryButtons.forEach(b => b.classList.remove('bg-[color:var(--accent)]','text-white'));
  e.target.classList.add('bg-[color:var(--accent)]','text-white');
  selectedCategory = e.target.dataset.cat;
  showAllFlag = false;
  applyFiltersAndRender();
}));
