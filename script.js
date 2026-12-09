const STORAGE_KEYS = {
  CART: "market_pro_cart_v1",
  ORDERS: "market_pro_orders_v1",
  CHECKOUT_PROFILE: "market_pro_profile_v1"
};

const CATEGORIES = [
  {
    id: "all",
    name: "Barchasi",
    icon: "🛍️",
    subcategories: ["Barcha bo‘limlar"]
  },
  {
    id: "fruits",
    name: "Mevalar",
    icon: "🍎",
    subcategories: ["Olma & Nok", "Sitrus mevalar", "Tropik mevalar", "Rezavor & Uzum"]
  },
  {
    id: "vegetables",
    name: "Sabzavotlar",
    icon: "🥦",
    subcategories: ["Pomidor & Bodring", "Ildizmevalar", "Ko‘katlar & Barg", "Karam & Qovoq"]
  },
  {
    id: "beverages",
    name: "Ichimliklar",
    icon: "🥤",
    subcategories: ["Gazli ichimliklar", "Sharbat & Nektar", "Choy & Qahva", "Mineral suvlar"]
  },
  {
    id: "groceries",
    name: "Oziq-ovqat",
    icon: "🌾",
    subcategories: ["Guruch & Don", "Yog‘ & Un", "Sut & Tuxum", "Shirinlik & Snak"]
  },
  {
    id: "household",
    name: "Maishiy mahsulotlar",
    icon: "🧼",
    subcategories: ["Kir yuvish", "Idish & Oshxona", "Tozalash vositalari", "Gigiyena & Qog‘oz"]
  }
];

const CATEGORY_PHOTO_POOLS = {
  fruits: [
    "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80"
  ],
  vegetables: [
    "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=600&q=80"
  ],
  beverages: [
    "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
  ],
  groceries: [
    "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519733870050-24e2d31b8f53?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80"
  ],
  household: [
    "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=600&q=80"
  ]
};

const SEED_ITEMS = {
  fruits: [
    "Qizil G‘ala olma", "Yashil Semerenko olma", "Sariq Golden olma", "Qoraqalpoq qovuni",
    "Shirin tarvuz", "Ekvador banani", "Ispan apelsini", "Yangi mandarin",
    "Limon sarasi", "Greypfrut ruby", "Ananas Gold", "Mango Kent",
    "Qizil uzum", "Husayni uzum", "Qora kishmish", "Qulupnay bog‘",
    "Malina yangi", "Ko‘k chernika", "Shaftoli tukli", "Nektarin shirin",
    "O‘rik subxoni", "Olxo‘ri ko‘k", "Gilos qizil", "Olcha sarasi",
    "Kivi yangi", "Anor qizil", "Xurmo korolyok", "Behi xushbo‘y",
    "Nok duchesse", "Avokado Hass", "Kokos yong‘oq", "Papaya tropik"
  ],
  vegetables: [
    "Pushti pomidor", "Gilos pomidor (Cherry)", "Bodring issiqxona", "Dala bodringi",
    "Qizil sabzi", "Yosh kartoshka", "Qizil piyoz", "Oq piyoz",
    "Sarimsoq piyoz", "Qizil lavlagi", "Oq karam", "Pekinka karam",
    "Brokkoli karam", "Gulkaram", "Qovoq shirin", "Baqlajon uzun",
    "Qizil bulg‘or qalampiri", "Sariq bulg‘or qalampiri", "Yashil qalampir", "Ko‘k piyoz",
    "Kashnich yangi", "Shivit xushbo‘y", "Rayhon binafsha", "Isiriq va ko‘kat seti",
    "Ismaloq bargi", "Salat bargi Aysberg", "Selderey poyasi", "Rediska qizil"
  ],
  beverages: [
    "Coca-Cola Classic 1.5L", "Coca-Cola Zero 1L", "Fanta Apelsin 1.5L", "Sprite 1.5L",
    "Pepsi Cola 1.5L", "7UP Limon 1.25L", "Chortoq gazli suv 1L", "Hydrolife gazsiz suv 1.5L",
    "Dena Olma sharbati 1L", "Dena Shaftoli sharbati 1L", "Bliss Multimeva 1L", "Bliss Apelsin 1L",
    "Lipton Qora choy 100 pak", "Ahmad Ceylon choyi 200g", "Greenfield Yasmin choy", "Nescafe Gold 190g",
    "Lavazza Espresso donali", "Jacobs Monarch 95g", "Moxito salqin ichimlik", "Limonad tarxun 1L",
    "Energetik ichimlik 0.25L", "Ayran tabiiy 0.5L", "Kefir ichimlik 1L", "Muzli choy shaftoli"
  ],
  groceries: [
    "Lazer guruch 1kg", "Devzira guruch 1kg", "Basmati guruch 1kg", "Oliy nav un 2kg",
    "Makfa makaron spagetti", "Makfa shoxcha makaron", "Kungaboqar yog‘i 1L", "Zaytun yog‘i Extra Virgin",
    "Sariyog‘ 82.5% 200g", "Sut 3.2% 1L", "Tuxum katta 10 dona", "Qatiq uy sharoitida 1L",
    "Tvorog 9% 400g", "Pishloq Golland 250g", "Shakar qum 1kg", "Tuz yodlangan 1kg",
    "Grechka yormasi 900g", "No‘xat sarasi 900g", "Loviya qizil 900g", "Mosh yashil 900g",
    "Suli yormasi (Gerkules)", "Qora shokolad 72%", "Sutli shokolad findiq", "Pechenye yubileyniy"
  ],
  household: [
    "Tide kir yuvish kukuni 3kg", "Ariel Color kapsulalar", "Persil avtomat gel 1.5L", "Lenor konditsioner 1L",
    "Fairy idish yuvish gel 900ml", "AOS limon idish gel", "Domestos universal 1L", "Cif krem tozalagich",
    "Zewa hojatxona qog‘ozi 8r", "Sochiq qog‘oz rulon 2x", "Salfetka qog‘oz 150d", "Chiqindi paketi 60L 30d",
    "Idish yuvish gubkasi 5d", "Lateks qo‘lqop juft", "Havo spreyi lavanda", "Oynalar uchun suyuqlik",
    "Pol yuvish vositasi 1L", "Kukunli oqartiruvchi 500g", "Suyuq sovun aloe 500ml", "Shampun mustahkamlovchi",
    "Tish pastasi himoya", "Tish cho‘tkasi yumshoq", "Paxta disklar 120d", "Vanna uchun mato"
  ]
};

function buildThreeHundredProducts() {
  const products = [];
  let idCounter = 1;

  CATEGORIES.filter((c) => c.id !== "all").forEach((cat) => {
    const baseNames = SEED_ITEMS[cat.id];
    const photos = CATEGORY_PHOTO_POOLS[cat.id];

    for (let i = 0; i < 60; i++) {
      const baseName = baseNames[i % baseNames.length];
      const variantIndex = Math.floor(i / baseNames.length);
      const subcat = cat.subcategories[i % cat.subcategories.length];

      const suffixOptions =
        cat.id === "fruits" || cat.id === "vegetables"
          ? ["1 kg", "500 g", "2 kg", "Qadoq"]
          : cat.id === "beverages"
            ? ["1 dona", "6 dona blok", "1.5 L", "0.5 L"]
            : cat.id === "groceries"
              ? ["1 dona", "Qadoq", "Oilaviy", "Standart"]
              : ["1 dona", "To‘plam", "Katta", "Ekonom"];

      const unit = suffixOptions[i % suffixOptions.length];
      const title =
        variantIndex === 0
          ? baseName
          : `${baseName} (${variantIndex === 1 ? "Tanlanma" : "Maxsus"})`;

      const priceSeed = ((i * 7919 + idCounter * 1301) % 22 + 1) * 5000;
      const price = Math.min(245000, Math.max(4000, priceSeed));
      const hasDiscount = i % 3 !== 0;
      const discountPercent = hasDiscount ? [10, 15, 20, 25, 30][(i + idCounter) % 5] : 0;
      const oldPrice = hasDiscount
        ? Math.round((price / (1 - discountPercent / 100)) / 500) * 500
        : null;

      products.push({
        id: idCounter,
        sku: `MP-${String(idCounter).padStart(3, "0")}`,
        title,
        categoryId: cat.id,
        categoryName: cat.name,
        subcategory: subcat,
        unit,
        price,
        oldPrice,
        discountPercent,
        image: photos[(i + idCounter) % photos.length]
      });

      idCounter++;
    }
  });

  return products;
}

const PRODUCTS = buildThreeHundredProducts();
const ITEMS_PER_PAGE = 24;

const state = {
  category: "all",
  subcategory: "all",
  search: "",
  minPrice: null,
  maxPrice: 250000,
  onlyDiscount: false,
  sort: "default",
  page: 1,
  cart: loadJson(STORAGE_KEYS.CART, []),
  orders: loadJson(STORAGE_KEYS.ORDERS, [])
};

const el = {
  categoryBar: document.getElementById("categoryBar"),
  megaMenu: document.getElementById("megaMenu"),
  megaMenuGrid: document.getElementById("megaMenuGrid"),
  megaMenuToggle: document.getElementById("megaMenuToggle"),
  liveSearchInput: document.getElementById("liveSearchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  minPriceInput: document.getElementById("minPriceInput"),
  maxPriceInput: document.getElementById("maxPriceInput"),
  priceRangeSlider: document.getElementById("priceRangeSlider"),
  priceRangeLabel: document.getElementById("priceRangeLabel"),
  sortSelect: document.getElementById("sortSelect"),
  onlyDiscountCheckbox: document.getElementById("onlyDiscountCheckbox"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  heroDiscountFilterBtn: document.getElementById("heroDiscountFilterBtn"),
  brandReset: document.getElementById("brandReset"),
  productsGrid: document.getElementById("productsGrid"),
  emptyState: document.getElementById("emptyState"),
  resultsSummary: document.getElementById("resultsSummary"),
  paginationControls: document.getElementById("paginationControls"),
  bottomPagination: document.getElementById("bottomPagination"),
  cartCountBadge: document.getElementById("cartCountBadge"),
  cartSubtitle: document.getElementById("cartSubtitle"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartSubtotalText: document.getElementById("cartSubtotalText"),
  cartSavingsText: document.getElementById("cartSavingsText"),
  cartDeliveryText: document.getElementById("cartDeliveryText"),
  cartTotalText: document.getElementById("cartTotalText"),
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  openCheckoutBtn: document.getElementById("openCheckoutBtn"),
  checkoutModal: document.getElementById("checkoutModal"),
  closeCheckoutBtn: document.getElementById("closeCheckoutBtn"),
  cancelCheckoutBtn: document.getElementById("cancelCheckoutBtn"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutSummaryBox: document.getElementById("checkoutSummaryBox"),
  customerName: document.getElementById("customerName"),
  customerPhone: document.getElementById("customerPhone"),
  deliveryCity: document.getElementById("deliveryCity"),
  paymentMethod: document.getElementById("paymentMethod"),
  deliveryAddress: document.getElementById("deliveryAddress"),
  deliveryNote: document.getElementById("deliveryNote"),
  openOrdersBtn: document.getElementById("openOrdersBtn"),
  closeOrdersBtn: document.getElementById("closeOrdersBtn"),
  ordersModal: document.getElementById("ordersModal"),
  ordersListContainer: document.getElementById("ordersListContainer"),
  ordersCountBadge: document.getElementById("ordersCountBadge"),
  toastContainer: document.getElementById("toastContainer")
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota or restriction ignored
  }
}

function formatPrice(amount) {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  el.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function renderCategories() {
  el.categoryBar.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === "all"
        ? PRODUCTS.length
        : PRODUCTS.filter((p) => p.categoryId === cat.id).length;
    const isActive = state.category === cat.id && state.subcategory === "all";
    return `
      <button
        type="button"
        class="cat-chip ${isActive ? "active" : ""}"
        data-cat="${cat.id}"
      >
        <span>${cat.icon}</span>
        <span>${cat.name}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  }).join("");

  const realCategories = CATEGORIES.filter((c) => c.id !== "all");
  el.megaMenuGrid.innerHTML = realCategories
    .map((cat) => {
      const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
      return `
        <div class="mega-col">
          <div class="mega-col-head">
            <button type="button" data-mega-cat="${cat.id}">${cat.icon} ${cat.name}</button>
            <span>${count} ta</span>
          </div>
          <ul class="mega-sub-list">
            ${cat.subcategories
              .map(
                (sub) => `
                  <li>
                    <button type="button" class="mega-sub-btn" data-mega-cat="${cat.id}" data-mega-sub="${sub}">
                      ${sub}
                    </button>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>
      `;
    })
    .join("");
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  const filtered = PRODUCTS.filter((item) => {
    if (state.category !== "all" && item.categoryId !== state.category) return false;
    if (state.subcategory !== "all" && item.subcategory !== state.subcategory) return false;
    if (state.onlyDiscount && item.discountPercent <= 0) return false;
    if (state.minPrice !== null && item.price < state.minPrice) return false;
    if (state.maxPrice !== null && item.price > state.maxPrice) return false;

    if (query) {
      const haystack = `${item.title} ${item.categoryName} ${item.subcategory} ${item.sku}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  if (state.sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === "discount-desc") {
    filtered.sort((a, b) => b.discountPercent - a.discountPercent);
  } else if (state.sort === "name-asc") {
    filtered.sort((a, b) => a.title.localeCompare(b.title, "uz"));
  }

  return filtered;
}

function getCartQty(productId) {
  const found = state.cart.find((item) => item.id === productId);
  return found ? found.qty : 0;
}

function renderPagination(totalPages) {
  if (totalPages <= 1) {
    el.paginationControls.innerHTML = "";
    el.bottomPagination.innerHTML = "";
    return;
  }

  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    pages.push(
      `<button type="button" class="page-btn ${p === state.page ? "active" : ""}" data-page="${p}">${p}</button>`
    );
  }

  const html = `
    <button type="button" class="page-btn" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>‹</button>
    ${pages.join("")}
    <button type="button" class="page-btn" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""}>›</button>
  `;

  el.paginationControls.innerHTML = html;
  el.bottomPagination.innerHTML = html;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  if (state.page > totalPages) state.page = 1;

  const start = (state.page - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  const activeCatObj = CATEGORIES.find((c) => c.id === state.category);
  const subLabel = state.subcategory !== "all" ? ` • ${state.subcategory}` : "";
  el.resultsSummary.textContent = `${activeCatObj ? activeCatObj.name : "Barchasi"}${subLabel}: ${filtered.length} ta mahsulot topildi`;

  renderPagination(totalPages);

  if (pageItems.length === 0) {
    el.productsGrid.innerHTML = "";
    el.emptyState.classList.remove("hidden");
    return;
  }

  el.emptyState.classList.add("hidden");
  el.productsGrid.innerHTML = pageItems
    .map((item) => {
      const qty = getCartQty(item.id);
      const controlHtml =
        qty > 0
          ? `
            <div class="qty-stepper">
              <button type="button" data-dec="${item.id}" aria-label="Kamaytirish">−</button>
              <span>${qty} ta savatda</span>
              <button type="button" data-inc="${item.id}" aria-label="Oshirish">+</button>
            </div>
          `
          : `
            <button type="button" class="add-to-cart-btn" data-add="${item.id}">
              + Savatchaga qo‘shish
            </button>
          `;

      return `
        <article class="product-card" data-product-id="${item.id}">
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            ${item.discountPercent > 0 ? `<span class="discount-badge">-${item.discountPercent}%</span>` : ""}
            <span class="sku-tag">${item.sku}</span>
          </div>
          <div class="product-body">
            <span class="product-cat">${item.categoryName} • ${item.subcategory}</span>
            <h3 class="product-title">${item.title}</h3>
            <p class="product-unit">O‘lchov: ${item.unit}</p>
            <div class="product-price-row">
              <span class="price-current">${formatPrice(item.price)}</span>
              ${item.oldPrice ? `<span class="price-old">${formatPrice(item.oldPrice)}</span>` : ""}
            </div>
            <div class="cart-controls-slot">${controlHtml}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateProductCardSlot(productId) {
  const card = el.productsGrid.querySelector(`[data-product-id="${productId}"]`);
  if (!card) return;
  const slot = card.querySelector(".cart-controls-slot");
  if (!slot) return;

  const qty = getCartQty(productId);
  slot.innerHTML =
    qty > 0
      ? `
        <div class="qty-stepper">
          <button type="button" data-dec="${productId}" aria-label="Kamaytirish">−</button>
          <span>${qty} ta savatda</span>
          <button type="button" data-inc="${productId}" aria-label="Oshirish">+</button>
        </div>
      `
      : `
        <button type="button" class="add-to-cart-btn" data-add="${productId}">
          + Savatchaga qo‘shish
        </button>
      `;
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      unit: product.unit,
      price: product.price,
      oldPrice: product.oldPrice || product.price,
      image: product.image,
      qty: 1
    });
  }

  saveJson(STORAGE_KEYS.CART, state.cart);
  renderCart();
  updateProductCardSlot(productId);
  showToast(`"${product.title}" savatchaga qo‘shildi`);
}

function changeCartQty(productId, delta) {
  const idx = state.cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;

  const nextQty = state.cart[idx].qty + delta;
  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else {
    state.cart[idx].qty = nextQty;
  }

  saveJson(STORAGE_KEYS.CART, state.cart);
  renderCart();
  updateProductCardSlot(productId);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveJson(STORAGE_KEYS.CART, state.cart);
  renderCart();
  updateProductCardSlot(productId);
}

function getCartTotals() {
  const totalCount = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const oldSubtotal = state.cart.reduce(
    (acc, item) => acc + (item.oldPrice || item.price) * item.qty,
    0
  );
  const savings = Math.max(0, oldSubtotal - subtotal);
  const delivery = subtotal === 0 ? 0 : subtotal >= 150000 ? 0 : 15000;
  const total = subtotal + delivery;

  return { totalCount, subtotal, savings, delivery, total };
}

function renderCart() {
  const { totalCount, subtotal, savings, delivery, total } = getCartTotals();

  el.cartCountBadge.textContent = totalCount;
  el.cartSubtitle.textContent = `${state.cart.length} xil mahsulot • ${totalCount} dona`;
  el.cartSubtotalText.textContent = formatPrice(subtotal);
  el.cartSavingsText.textContent = `-${formatPrice(savings)}`;
  el.cartDeliveryText.textContent =
    subtotal === 0 ? "0 so‘m" : delivery === 0 ? "Bepul" : formatPrice(delivery);
  el.cartTotalText.textContent = formatPrice(total);
  el.openCheckoutBtn.disabled = state.cart.length === 0;

  if (state.cart.length === 0) {
    el.cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <h3>Savatchangiz bo‘sh</h3>
        <p>Katalogdan mahsulot tanlab savatchaga qo‘shing.</p>
      </div>
    `;
    return;
  }

  el.cartItemsContainer.innerHTML = state.cart
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" />
          <div class="cart-item-info">
            <h4>${item.title}</h4>
            <small>${item.unit} • ${formatPrice(item.price)}</small>
            <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
          </div>
          <div class="cart-qty-box">
            <div class="cart-qty-controls">
              <button type="button" data-cart-dec="${item.id}">−</button>
              <strong>${item.qty}</strong>
              <button type="button" data-cart-inc="${item.id}">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-cart-del="${item.id}">O‘chirish</button>
          </div>
        </div>
      `
    )
    .join("");
}

function openDrawer() {
  el.cartDrawer.classList.add("open");
  el.drawerBackdrop.classList.remove("hidden");
}

function closeDrawer() {
  el.cartDrawer.classList.remove("open");
  if (el.checkoutModal.classList.contains("hidden") && el.ordersModal.classList.contains("hidden")) {
    el.drawerBackdrop.classList.add("hidden");
  }
}

function openCheckoutModal() {
  if (state.cart.length === 0) return;
  const profile = loadJson(STORAGE_KEYS.CHECKOUT_PROFILE, null);
  if (profile) {
    el.customerName.value = profile.name || "";
    el.customerPhone.value = profile.phone || "";
    el.deliveryCity.value = profile.city || "Toshkent sh., Yunusobod tumani";
    el.deliveryAddress.value = profile.address || "";
  }

  const { totalCount, subtotal, delivery, total } = getCartTotals();
  el.checkoutSummaryBox.innerHTML = `
    <div><strong>Mahsulotlar soni:</strong> ${totalCount} dona (${state.cart.length} xil)</div>
    <div><strong>Mahsulotlar narxi:</strong> ${formatPrice(subtotal)}</div>
    <div><strong>Yetkazib berish:</strong> ${delivery === 0 ? "Bepul" : formatPrice(delivery)}</div>
    <div style="margin-top:6px;font-size:1rem;"><strong>Jami to‘lov:</strong> ${formatPrice(total)}</div>
  `;

  el.cartDrawer.classList.remove("open");
  el.checkoutModal.classList.remove("hidden");
  el.drawerBackdrop.classList.remove("hidden");
}

function closeCheckoutModal() {
  el.checkoutModal.classList.add("hidden");
  el.drawerBackdrop.classList.add("hidden");
}

function renderOrdersHistory() {
  el.ordersCountBadge.textContent = state.orders.length;

  if (state.orders.length === 0) {
    el.ordersListContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📦</div>
        <h3>Hali buyurtmalar yo‘q</h3>
        <p>Birinchi buyurtmangizni rasmiylashtirganingizda u shu yerda saqlanadi.</p>
      </div>
    `;
    return;
  }

  el.ordersListContainer.innerHTML = state.orders
    .map(
      (order) => `
        <div class="order-card">
          <div class="order-top">
            <strong>Buyurtma #${order.id}</strong>
            <span class="order-status">${order.status}</span>
          </div>
          <div class="order-meta">
            📅 ${order.date} • 👤 ${order.customer.name} (${order.customer.phone})<br />
            📍 ${order.customer.city}, ${order.customer.address}<br />
            💳 ${order.paymentMethod}
          </div>
          <ul class="order-items-list">
            ${order.items
              .map((i) => `<li>${i.title} — ${i.qty} × ${formatPrice(i.price)}</li>`)
              .join("")}
          </ul>
          <div class="order-total-line">
            <span>Yetkazish: ${order.delivery === 0 ? "Bepul" : formatPrice(order.delivery)}</span>
            <span>Jami: ${formatPrice(order.total)}</span>
          </div>
        </div>
      `
    )
    .join("");
}

function openOrdersModal() {
  renderOrdersHistory();
  el.ordersModal.classList.remove("hidden");
  el.drawerBackdrop.classList.remove("hidden");
}

function closeOrdersModal() {
  el.ordersModal.classList.add("hidden");
  el.drawerBackdrop.classList.add("hidden");
}

function resetAllFilters() {
  state.category = "all";
  state.subcategory = "all";
  state.search = "";
  state.minPrice = null;
  state.maxPrice = 250000;
  state.onlyDiscount = false;
  state.sort = "default";
  state.page = 1;

  el.liveSearchInput.value = "";
  el.minPriceInput.value = "";
  el.maxPriceInput.value = "";
  el.priceRangeSlider.value = "250000";
  el.priceRangeLabel.textContent = formatPrice(250000);
  el.onlyDiscountCheckbox.checked = false;
  el.sortSelect.value = "default";

  renderCategories();
  renderCatalog();
}

function syncMaxPrice(val) {
  const num = Number(val);
  const clamped = Number.isFinite(num) && num > 0 ? Math.min(250000, num) : 250000;
  state.maxPrice = clamped;
  el.priceRangeSlider.value = String(clamped);
  el.priceRangeLabel.textContent = formatPrice(clamped);
  state.page = 1;
  renderCatalog();
}

function bindEvents() {
  el.megaMenuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = el.megaMenu.classList.toggle("open");
    el.megaMenuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!el.megaMenu.contains(e.target) && !el.megaMenuToggle.contains(e.target)) {
      el.megaMenu.classList.remove("open");
      el.megaMenuToggle.setAttribute("aria-expanded", "false");
    }
  });

  el.megaMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mega-cat]");
    if (!btn) return;
    state.category = btn.dataset.megaCat;
    state.subcategory = btn.dataset.megaSub || "all";
    state.page = 1;
    el.megaMenu.classList.remove("open");
    renderCategories();
    renderCatalog();
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  });

  el.categoryBar.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    state.category = chip.dataset.cat;
    state.subcategory = "all";
    state.page = 1;
    renderCategories();
    renderCatalog();
  });

  el.liveSearchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.page = 1;
    renderCatalog();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    el.liveSearchInput.value = "";
    state.search = "";
    state.page = 1;
    renderCatalog();
    el.liveSearchInput.focus();
  });

  el.minPriceInput.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    state.minPrice = val === "" ? null : Math.max(0, Number(val));
    state.page = 1;
    renderCatalog();
  });

  el.maxPriceInput.addEventListener("input", (e) => {
    const raw = e.target.value.trim();
    if (raw === "") {
      state.maxPrice = 250000;
      el.priceRangeSlider.value = "250000";
      el.priceRangeLabel.textContent = formatPrice(250000);
      state.page = 1;
      renderCatalog();
      return;
    }
    syncMaxPrice(raw);
  });

  el.priceRangeSlider.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    el.maxPriceInput.value = String(val);
    syncMaxPrice(val);
  });

  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.page = 1;
    renderCatalog();
  });

  el.onlyDiscountCheckbox.addEventListener("change", (e) => {
    state.onlyDiscount = e.target.checked;
    state.page = 1;
    renderCatalog();
  });

  el.heroDiscountFilterBtn.addEventListener("click", () => {
    state.onlyDiscount = true;
    el.onlyDiscountCheckbox.checked = true;
    state.page = 1;
    renderCatalog();
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  });

  el.resetFiltersBtn.addEventListener("click", resetAllFilters);
  el.emptyResetBtn.addEventListener("click", resetAllFilters);
  el.brandReset.addEventListener("click", (e) => {
    e.preventDefault();
    resetAllFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const handlePageClick = (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    renderCatalog();
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  };
  el.paginationControls.addEventListener("click", handlePageClick);
  el.bottomPagination.addEventListener("click", handlePageClick);

  el.productsGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) return addToCart(Number(addBtn.dataset.add));

    const incBtn = e.target.closest("[data-inc]");
    if (incBtn) return changeCartQty(Number(incBtn.dataset.inc), 1);

    const decBtn = e.target.closest("[data-dec]");
    if (decBtn) return changeCartQty(Number(decBtn.dataset.dec), -1);
  });

  el.cartItemsContainer.addEventListener("click", (e) => {
    const incBtn = e.target.closest("[data-cart-inc]");
    if (incBtn) return changeCartQty(Number(incBtn.dataset.cart-inc), 1);

    const decBtn = e.target.closest("[data-cart-dec]");
    if (decBtn) return changeCartQty(Number(decBtn.dataset.cart-dec), -1);

    const delBtn = e.target.closest("[data-cart-del]");
    if (delBtn) return removeFromCart(Number(delBtn.dataset.cart-del));
  });

  el.openCartBtn.addEventListener("click", openDrawer);
  el.closeCartBtn.addEventListener("click", closeDrawer);
  el.openCheckoutBtn.addEventListener("click", openCheckoutModal);
  el.closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
  el.cancelCheckoutBtn.addEventListener("click", closeCheckoutModal);
  el.openOrdersBtn.addEventListener("click", openOrdersModal);
  el.closeOrdersBtn.addEventListener("click", closeOrdersModal);

  el.drawerBackdrop.addEventListener("click", () => {
    closeDrawer();
    closeCheckoutModal();
    closeOrdersModal();
  });

  el.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.cart.length === 0) return;

    const customer = {
      name: el.customerName.value.trim(),
      phone: el.customerPhone.value.trim(),
      city: el.deliveryCity.value,
      address: el.deliveryAddress.value.trim(),
      note: el.deliveryNote.value.trim()
    };

    saveJson(STORAGE_KEYS.CHECKOUT_PROFILE, {
      name: customer.name,
      phone: customer.phone,
      city: customer.city,
      address: customer.address
    });

    const { subtotal, delivery, total } = getCartTotals();
    const order = {
      id: Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleString("uz-UZ"),
      status: "Qabul qilindi",
      customer,
      paymentMethod: el.paymentMethod.value,
      items: state.cart.map((i) => ({ ...i })),
      subtotal,
      delivery,
      total
    };

    state.orders.unshift(order);
    saveJson(STORAGE_KEYS.ORDERS, state.orders);

    state.cart = [];
    saveJson(STORAGE_KEYS.CART, state.cart);

    renderCart();
    renderCatalog();
    renderOrdersHistory();
    closeCheckoutModal();
    showToast(`Buyurtma #${order.id} muvaffaqiyatli rasmiylashtirildi!`);
    openOrdersModal();
  });
}

function init() {
  renderCategories();
  renderCatalog();
  renderCart();
  renderOrdersHistory();
  bindEvents();
}

init();