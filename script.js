/* ==========================================================================
   DREAM HOME — Client Application, LocalStorage Relational Store & Auth Engine
   Currency: Moroccan Dirham (MAD)
   ========================================================================== */

(() => {
  'use strict';

  const DB_STORAGE_KEY = 'DREAM_HOME_ATELIER_DB_V1';

  // Seed Architectural & Interior Catalog in MAD with multi-finish color swatches
  const SEED_PRODUCTS = [
    {
      id: 'dh-piece-01',
      title: 'Sidi Kaouki Low Lounge Sofa',
      category: 'Living',
      basePrice: 42500,
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=85',
      description: 'Deep-seated architectural sofa upholstered in Belgian linen with hand-turned cedar plinth.',
      specs: 'Dimensions: 290 cm W × 106 cm D × 68 cm H · Belgian Linen & Atlas Cedar',
      finishes: [
        {
          name: 'Raw Limestone Linen',
          color: '#dfd8cc',
          priceDelta: 0,
          image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Smoked Umber Wool',
          color: '#4a3b31',
          priceDelta: 2400,
          image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Warm Terracotta Clay',
          color: '#b5694d',
          priceDelta: 1800,
          image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-piece-02',
      title: 'Koutoubia Monolith Floor Lamp',
      category: 'Lighting',
      basePrice: 14800,
      image: 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1200&q=85',
      description: 'Sculptural vertical column luminaire casting warm 2400K–5600K dimmable architectural light.',
      specs: 'Height: 148 cm · CRI 97+ Warm-Dim LED · Hand-Brushed Alloy & Alabaster Diffuser',
      finishes: [
        {
          name: 'Brushed Champagne Brass',
          color: '#bfa06b',
          priceDelta: 0,
          image: 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Oil-Rubbed Bronze',
          color: '#2d2620',
          priceDelta: 1200,
          image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-piece-03',
      title: 'Atlas Travertine Dining Table',
      category: 'Dining',
      basePrice: 36000,
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      description: 'Honed open-pore travertine slab supported by twin architectural cylindrical columns.',
      specs: 'Dimensions: 240 cm L × 105 cm W × 75 cm H · Seats 8–10 · Matte Stone Sealer',
      finishes: [
        {
          name: 'Honed Roman Travertine',
          color: '#d8cfc0',
          priceDelta: 0,
          image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Noce Walnut Stone',
          color: '#6e5642',
          priceDelta: 3200,
          image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-piece-04',
      title: 'Tadelakt Mineral Wall System',
      category: 'Surfaces',
      basePrice: 9400,
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
      description: 'Traditional lime-plaster architectural surface kit burnished with river agate and olive soap.',
      specs: 'Coverage: ~25 m² per Atelier Kit · Breathable Natural Lime · Water-Resistant Finish',
      finishes: [
        {
          name: 'Dune Chalk',
          color: '#e6dfd3',
          priceDelta: 0,
          image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Ochre Earth',
          color: '#c48b5a',
          priceDelta: 950,
          image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Basalt Charcoal',
          color: '#2b2a29',
          priceDelta: 1100,
          image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-piece-05',
      title: 'Rabat Cantilever Reading Chair',
      category: 'Living',
      basePrice: 19200,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=85',
      description: 'Sculpted saddle-leather sling chair paired with a brushed steel tubular frame.',
      specs: 'Dimensions: 76 cm W × 82 cm D × 74 cm H · Full-Grain Vegetable-Tanned Leather',
      finishes: [
        {
          name: 'Saddle Cognac',
          color: '#9c5a34',
          priceDelta: 0,
          image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Obsidian Hide',
          color: '#1f1e1d',
          priceDelta: 600,
          image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-piece-06',
      title: 'Horizon Linear Pendant',
      category: 'Lighting',
      basePrice: 16400,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85',
      description: 'Minimalist suspended architectural light bar engineered for dining tables and islands.',
      specs: 'Length: 180 cm · Adjustable Suspension Cables · Warm 2400K–4000K Tunable',
      finishes: [
        {
          name: 'Anodized Champagne',
          color: '#c7ab7c',
          priceDelta: 0,
          image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Matte Graphitic Black',
          color: '#222120',
          priceDelta: 0,
          image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    }
  ];

  const GALLERY_ITEMS = [
    {
      tag: '01 / ANFA PAVILION',
      title: 'Sunken Limestone Salon',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85'
    },
    {
      tag: '02 / PALMERAIE RESIDENCE',
      title: 'Monolithic Travertine Culinary Block',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=85'
    },
    {
      tag: '03 / RABAT COURTYARD',
      title: '2400K Warm Alabaster Gallery',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85'
    }
  ];

  // LocalStorage Relational Database Wrapper
  const Database = {
    load() {
      try {
        const raw = localStorage.getItem(DB_STORAGE_KEY);
        if (raw) {
          return JSON.parse(raw);
        }
      } catch (err) {
        console.warn('Database read error, seeding fresh store:', err);
      }
      return this.seed();
    },

    seed() {
      const initialState = {
        products: SEED_PRODUCTS,
        users: [
          {
            id: 'usr-admin-01',
            name: 'Atelier Director',
            email: 'admin@dreamhome.ma',
            password: 'admin123',
            role: 'admin'
          }
        ],
        session: null,
        cart: [],
        orders: [
          {
            id: 'DH-2026-804',
            clientName: 'Karim El Mansouri',
            clientEmail: 'karim@mansouri.ma',
            itemsCount: 2,
            totalMAD: 57300,
            createdAt: '2026-02-18'
          }
        ],
        preferences: {
          theme: 'light',
          lighting: 'day',
          floorArea: 240
        }
      };
      this.save(initialState);
      return initialState;
    },

    save(state) {
      try {
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.error('Database write error:', err);
      }
    },

    reset() {
      localStorage.removeItem(DB_STORAGE_KEY);
      return this.seed();
    }
  };

  let db = Database.load();

  // Ephemeral UI State
  const uiState = {
    category: 'All',
    search: '',
    sort: 'featured',
    selectedFinishIndex: {},
    activeModalProductId: null,
    authMode: 'login'
  };

  db.products.forEach((p) => {
    uiState.selectedFinishIndex[p.id] = 0;
  });

  // Formatting Helper for Moroccan Dirham (MAD)
  function formatMAD(amount) {
    const num = Number(amount) || 0;
    return `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(num)} MAD`;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 320);
    }, 2800);
  }

  // Dual-Axis Theme & Lighting Sync (Daylight 5600K <-> 2400K Warm Evening)
  function applyVisualModes() {
    const theme = db.preferences?.theme || 'light';
    const lighting = db.preferences?.lighting || 'day';

    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-lighting', lighting);

    const isNight = lighting === 'night';
    const lightingLabel = document.getElementById('lighting-label');
    const lightingToggle = document.getElementById('lighting-toggle');
    const heroBtn = document.getElementById('hero-lighting-btn');
    const kelvinReadout = document.getElementById('hero-kelvin-readout');
    const footerStatus = document.getElementById('footer-lighting-status');
    const modalTag = document.getElementById('modal-lighting-tag');

    if (lightingLabel) lightingLabel.textContent = isNight ? 'Evening 2400K' : 'Daylight 5600K';
    if (lightingToggle) lightingToggle.setAttribute('aria-pressed', String(isNight));
    if (heroBtn) {
      heroBtn.textContent = isNight ? 'Switch to 5600K Daylight' : 'Preview 2400K Evening Glow';
    }
    if (kelvinReadout) {
      kelvinReadout.textContent = isNight ? 'Warm Evening · 2400K' : 'Natural Daylight · 5600K';
    }
    if (footerStatus) {
      footerStatus.textContent = isNight ? '2400K Warm Evening' : '5600K Daylight';
    }
    if (modalTag) {
      modalTag.textContent = isNight ? '2400K Evening' : '5600K Daylight';
    }
  }

  function toggleLighting() {
    const current = db.preferences?.lighting || 'day';
    db.preferences.lighting = current === 'day' ? 'night' : 'day';
    Database.save(db);
    applyVisualModes();
    showToast(
      db.preferences.lighting === 'night'
        ? 'Architectural lighting set to 2400K Warm Evening'
        : 'Architectural lighting set to 5600K Natural Daylight'
    );
  }

  function toggleTheme() {
    const current = db.preferences?.theme || 'light';
    db.preferences.theme = current === 'light' ? 'dark' : 'light';
    Database.save(db);
    applyVisualModes();
  }

  // Compute Effective Price & Image for Selected Finish
  function getProductFinish(product, finishIdx) {
    const finishes = product.finishes || [];
    return finishes[finishIdx] || finishes[0] || { name: 'Standard', priceDelta: 0, image: product.image, color: '#8c6d46' };
  }

  function getEffectivePrice(product, finishIdx) {
    const finish = getProductFinish(product, finishIdx);
    return (Number(product.basePrice) || 0) + (Number(finish.priceDelta) || 0);
  }

  // Filter, Search & Sort Catalog
  function getFilteredProducts() {
    const query = uiState.search.trim().toLowerCase();

    let list = db.products.filter((item) => {
      const matchesCategory = uiState.category === 'All' || item.category === uiState.category;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.finishes || []).some((f) => f.name.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });

    if (uiState.sort === 'price-asc') {
      list = [...list].sort((a, b) => getEffectivePrice(a, uiState.selectedFinishIndex[a.id] || 0) - getEffectivePrice(b, uiState.selectedFinishIndex[b.id] || 0));
    } else if (uiState.sort === 'price-desc') {
      list = [...list].sort((a, b) => getEffectivePrice(b, uiState.selectedFinishIndex[b.id] || 0) - getEffectivePrice(a, uiState.selectedFinishIndex[a.id] || 0));
    }

    return list;
  }

  // Render Catalog Grid
  function renderCatalog() {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-search-state');
    if (!grid) return;

    const items = getFilteredProducts();
    if (items.length === 0) {
      grid.innerHTML = '';
      emptyState?.classList.remove('hidden');
      return;
    }
    emptyState?.classList.add('hidden');

    grid.innerHTML = items
      .map((product) => {
        const activeIdx = uiState.selectedFinishIndex[product.id] || 0;
        const activeFinish = getProductFinish(product, activeIdx);
        const displayPrice = getEffectivePrice(product, activeIdx);
        const displayImg = activeFinish.image || product.image;

        const swatchesHtml = (product.finishes || [])
          .map(
            (fin, idx) => `
            <button
              type="button"
              class="swatch-btn ${idx === activeIdx ? 'active' : ''}"
              style="background-color: ${fin.color};"
              title="${fin.name}${fin.priceDelta ? ` (+${formatMAD(fin.priceDelta)})` : ''}"
              aria-label="Select finish ${fin.name}"
              data-action="select-finish"
              data-product-id="${product.id}"
              data-finish-index="${idx}"
            ></button>
          `
          )
          .join('');

        return `
          <article class="product-card" data-id="${product.id}">
            <div class="card-media" data-action="open-detail" data-product-id="${product.id}">
              <img src="${displayImg}" alt="${product.title}" loading="lazy" />
              <div class="card-lighting-overlay"></div>
              <span class="card-category-tag">${product.category}</span>
            </div>
            <div class="card-body">
              <div class="card-top-row">
                <h3 class="card-title" data-action="open-detail" data-product-id="${product.id}">${product.title}</h3>
                <span class="card-price">${formatMAD(displayPrice)}</span>
              </div>
              <p class="card-desc">${product.description}</p>

              <div class="swatch-section">
                <div class="swatch-label-row">
                  <span>Finish: <strong>${activeFinish.name}</strong></span>
                  <span>${activeFinish.priceDelta ? `+${formatMAD(activeFinish.priceDelta)}` : 'Included'}</span>
                </div>
                <div class="swatch-row">${swatchesHtml}</div>
              </div>

              <div class="card-actions">
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-action="add-to-cart"
                  data-product-id="${product.id}"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  class="btn btn-outline btn-sm"
                  data-action="open-detail"
                  data-product-id="${product.id}"
                >
                  Inspect
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    observeReveals();
  }

  // Product Detail Modal
  function openProductModal(productId) {
    const product = db.products.find((p) => p.id === productId);
    if (!product) return;

    uiState.activeModalProductId = productId;
    const activeIdx = uiState.selectedFinishIndex[productId] || 0;
    const finish = getProductFinish(product, activeIdx);

    document.getElementById('modal-product-img').src = finish.image || product.image;
    document.getElementById('modal-product-img').alt = product.title;
    document.getElementById('modal-product-category').textContent = product.category;
    document.getElementById('modal-product-title').textContent = product.title;
    document.getElementById('modal-product-price').textContent = formatMAD(getEffectivePrice(product, activeIdx));
    document.getElementById('modal-product-desc').textContent = product.description;
    document.getElementById('modal-selected-finish').textContent = finish.name;
    document.getElementById('modal-product-specs').textContent = product.specs || 'Bespoke Dream Home Atelier Edition';

    const swatchRow = document.getElementById('modal-swatch-row');
    swatchRow.innerHTML = (product.finishes || [])
      .map(
        (fin, idx) => `
        <button
          type="button"
          class="swatch-btn ${idx === activeIdx ? 'active' : ''}"
          style="background-color: ${fin.color};"
          title="${fin.name}"
          data-modal-finish-index="${idx}"
        ></button>
      `
      )
      .join('');

    document.getElementById('product-modal').classList.remove('hidden');
  }

  function closeProductModal() {
    document.getElementById('product-modal')?.classList.add('hidden');
    uiState.activeModalProductId = null;
  }

  // Gallery Lightbox Modal
  function openLightbox(index) {
    const item = GALLERY_ITEMS[index];
    if (!item) return;
    document.getElementById('lightbox-img').src = item.image;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-tag').textContent = item.tag;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-modal').classList.remove('hidden');
  }

  function closeLightbox() {
    document.getElementById('lightbox-modal')?.classList.add('hidden');
  }

  // Shopping Bag / Acquisition Drawer Operations
  function addToCart(productId) {
    const product = db.products.find((p) => p.id === productId);
    if (!product) return;

    const finishIdx = uiState.selectedFinishIndex[productId] || 0;
    const finish = getProductFinish(product, finishIdx);
    const unitPrice = getEffectivePrice(product, finishIdx);
    const lineKey = `${product.id}__${finishIdx}`;

    const existing = db.cart.find((c) => c.lineKey === lineKey);
    if (existing) {
      existing.qty += 1;
    } else {
      db.cart.push({
        lineKey,
        productId: product.id,
        title: product.title,
        finishName: finish.name,
        unitPrice,
        image: finish.image || product.image,
        qty: 1
      });
    }

    Database.save(db);
    renderCart();
    renderDashboard();
    showToast(`${product.title} (${finish.name}) added to bag`);
  }

  function updateCartQty(lineKey, delta) {
    const idx = db.cart.findIndex((c) => c.lineKey === lineKey);
    if (idx === -1) return;
    db.cart[idx].qty += delta;
    if (db.cart[idx].qty <= 0) {
      db.cart.splice(idx, 1);
    }
    Database.save(db);
    renderCart();
    renderDashboard();
  }

  function renderCart() {
    const container = document.getElementById('cart-items-container');
    const countBadge = document.getElementById('cart-count');
    const subtotalEl = document.getElementById('cart-subtotal');

    const totalQty = db.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotalMAD = db.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

    if (countBadge) countBadge.textContent = String(totalQty);
    if (subtotalEl) subtotalEl.textContent = formatMAD(subtotalMAD);

    if (!container) return;

    if (db.cart.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Your acquisition bag is currently empty.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = db.cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" />
          <div>
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-meta">${item.finishName} · ${formatMAD(item.unitPrice)}</div>
            <div class="cart-qty-row">
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-cart-action="dec" data-line-key="${item.lineKey}">&minus;</button>
                <span style="padding: 0 0.55rem; font-size: 0.82rem;">${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-action="inc" data-line-key="${item.lineKey}">+</button>
              </div>
              <strong style="font-size: 0.86rem;">${formatMAD(item.unitPrice * item.qty)}</strong>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  function checkoutCart() {
    if (db.cart.length === 0) {
      showToast('Add architectural pieces to your bag before confirming.');
      return;
    }

    const totalMAD = db.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const itemsCount = db.cart.reduce((sum, item) => sum + item.qty, 0);
    const clientName = db.session ? db.session.name : 'Guest Private Client';
    const clientEmail = db.session ? db.session.email : 'guest@dreamhome.ma';

    const order = {
      id: `DH-2026-${Math.floor(100 + Math.random() * 899)}`,
      clientName,
      clientEmail,
      itemsCount,
      totalMAD,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    db.orders.unshift(order);
    db.cart = [];
    Database.save(db);

    renderCart();
    renderDashboard();
    renderAdminTables();
    closeCartDrawer();
    showToast(`Commission ${order.id} recorded (${formatMAD(totalMAD)})`);
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    drawer?.classList.remove('hidden');
    drawer?.setAttribute('aria-hidden', 'false');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    drawer?.classList.add('hidden');
    drawer?.setAttribute('aria-hidden', 'true');
  }

  // Interactive Studio Ledger & Budget Estimator
  function renderDashboard() {
    const catalogValue = db.products.reduce((sum, p) => sum + (Number(p.basePrice) || 0), 0);
    const cartValue = db.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const cartItems = db.cart.reduce((sum, item) => sum + item.qty, 0);
    const ordersCount = db.orders.length;
    const ordersRevenue = db.orders.reduce((sum, o) => sum + (Number(o.totalMAD) || 0), 0);

    const elCatalogVal = document.getElementById('dash-total-catalog-value');
    const elSkuCount = document.getElementById('dash-sku-count');
    const elCartVal = document.getElementById('dash-cart-value');
    const elCartItems = document.getElementById('dash-cart-items');
    const elOrdersCount = document.getElementById('dash-orders-count');
    const elOrdersRev = document.getElementById('dash-orders-revenue');

    if (elCatalogVal) elCatalogVal.textContent = formatMAD(catalogValue);
    if (elSkuCount) elSkuCount.textContent = `${db.products.length} active bespoke editions`;
    if (elCartVal) elCartVal.textContent = formatMAD(cartValue);
    if (elCartItems) elCartItems.textContent = `${cartItems} pieces selected`;
    if (elOrdersCount) elOrdersCount.textContent = String(ordersCount);
    if (elOrdersRev) elOrdersRev.textContent = `${formatMAD(ordersRevenue)} settled`;

    // Category Investment Bar Breakdown
    const categories = ['Living', 'Lighting', 'Dining', 'Surfaces'];
    const totalsByCat = categories.map((cat) => ({
      cat,
      value: db.products
        .filter((p) => p.category === cat)
        .reduce((sum, p) => sum + (Number(p.basePrice) || 0), 0)
    }));
    const maxCatVal = Math.max(1, ...totalsByCat.map((t) => t.value));

    const chartContainer = document.getElementById('category-chart');
    if (chartContainer) {
      chartContainer.innerHTML = totalsByCat
        .map((entry) => {
          const pct = Math.round((entry.value / maxCatVal) * 100);
          return `
            <div class="chart-row">
              <div class="chart-meta">
                <span>${entry.cat}</span>
                <strong>${formatMAD(entry.value)}</strong>
              </div>
              <div class="chart-track">
                <div class="chart-fill" style="width: ${pct}%;"></div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Residence Floor Area Estimator (1,800 MAD / m² benchmark)
    const area = Number(db.preferences?.floorArea) || 240;
    const slider = document.getElementById('area-slider');
    const areaReadout = document.getElementById('area-readout');
    const turnkeyEl = document.getElementById('turnkey-estimate');
    if (slider) slider.value = String(area);
    if (areaReadout) areaReadout.textContent = `${area} m²`;
    if (turnkeyEl) turnkeyEl.textContent = formatMAD(area * 1800);
  }

  // Authentication & Session Management
  function syncAuthUI() {
    const badgeName = document.getElementById('header-user-name');
    const loggedOutView = document.getElementById('auth-logged-out-view');
    const loggedInView = document.getElementById('auth-logged-in-view');

    if (db.session) {
      if (badgeName) badgeName.textContent = db.session.name.split(' ')[0];
      loggedOutView?.classList.add('hidden');
      loggedInView?.classList.remove('hidden');
      document.getElementById('profile-display-name').textContent = db.session.name;
      document.getElementById('profile-display-email').textContent = db.session.email;
      document.getElementById('profile-display-role').textContent = db.session.role;
    } else {
      if (badgeName) badgeName.textContent = 'Sign In';
      loggedOutView?.classList.remove('hidden');
      loggedInView?.classList.add('hidden');
    }
  }

  function openAuthModal() {
    syncAuthUI();
    document.getElementById('auth-modal')?.classList.remove('hidden');
  }

  function closeAuthModal() {
    document.getElementById('auth-modal')?.classList.add('hidden');
  }

  function handleAuthSubmit(e) {
    e.preventDefault();
    const emailInput = document.getElementById('auth-email').value.trim().toLowerCase();
    const passwordInput = document.getElementById('auth-password').value;
    const nameInput = document.getElementById('auth-name').value.trim();

    if (uiState.authMode === 'register') {
      const exists = db.users.some((u) => u.email.toLowerCase() === emailInput);
      if (exists) {
        showToast('An account with this email already exists.');
        return;
      }
      const newUser = {
        id: `usr-${Date.now()}`,
        name: nameInput || 'Atelier Client',
        email: emailInput,
        password: passwordInput,
        role: 'client'
      };
      db.users.push(newUser);
      db.session = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      };
      Database.save(db);
      syncAuthUI();
      closeAuthModal();
      showToast(`Welcome to Dream Home, ${newUser.name}`);
    } else {
      const user = db.users.find(
        (u) => u.email.toLowerCase() === emailInput && u.password === passwordInput
      );
      if (!user) {
        showToast('Invalid email or password.');
        return;
      }
      db.session = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      };
      Database.save(db);
      syncAuthUI();
      closeAuthModal();
      showToast(`Signed in as ${user.name}`);
    }
  }

  function logoutUser() {
    db.session = null;
    Database.save(db);
    syncAuthUI();
    closeAuthModal();
    showToast('Signed out of atelier session');
  }

  // Admin Console CRUD & Ledger
  function openAdminModal() {
    renderAdminTables();
    document.getElementById('admin-modal')?.classList.remove('hidden');
  }

  function closeAdminModal() {
    document.getElementById('admin-modal')?.classList.add('hidden');
  }

  function renderAdminTables() {
    const invBody = document.getElementById('admin-inventory-tbody');
    const ordersBody = document.getElementById('admin-orders-tbody');

    if (invBody) {
      invBody.innerHTML = db.products
        .map(
          (p) => `
          <tr>
            <td><strong>${p.title}</strong></td>
            <td>${p.category}</td>
            <td>${formatMAD(p.basePrice)}</td>
            <td>
              <button type="button" class="btn btn-outline btn-sm" data-delete-product="${p.id}">Remove</button>
            </td>
          </tr>
        `
        )
        .join('');
    }

    if (ordersBody) {
      ordersBody.innerHTML = db.orders
        .map(
          (o) => `
          <tr>
            <td><code>${o.id}</code></td>
            <td>${o.clientName}</td>
            <td>${o.itemsCount}</td>
            <td><strong>${formatMAD(o.totalMAD)}</strong></td>
          </tr>
        `
        )
        .join('');
    }
  }

  function handleAdminAddProduct(e) {
    e.preventDefault();
    const title = document.getElementById('new-title').value.trim();
    const category = document.getElementById('new-category').value;
    const basePrice = Number(document.getElementById('new-price').value);
    const image = document.getElementById('new-image').value.trim();
    const description = document.getElementById('new-desc').value.trim();

    if (!title || !basePrice || !image) return;

    const newItem = {
      id: `dh-piece-${Date.now()}`,
      title,
      category,
      basePrice,
      image,
      description,
      specs: 'Bespoke Atelier Commission · Crafted in Morocco',
      finishes: [
        { name: 'Atelier Limestone', color: '#dfd8cc', priceDelta: 0, image },
        { name: 'Smoked Cedar', color: '#4a3b31', priceDelta: 1500, image }
      ]
    };

    db.products.unshift(newItem);
    uiState.selectedFinishIndex[newItem.id] = 0;
    Database.save(db);

    e.target.reset();
    renderCatalog();
    renderDashboard();
    renderAdminTables();
    showToast(`Committed "${title}" to catalog database`);
  }

  function deleteProduct(productId) {
    db.products = db.products.filter((p) => p.id !== productId);
    db.cart = db.cart.filter((c) => c.productId !== productId);
    Database.save(db);
    renderCatalog();
    renderCart();
    renderDashboard();
    renderAdminTables();
    showToast('Piece removed from catalog');
  }

  // IntersectionObserver for Subtle Architectural Reveals
  let revealObserver;
  function observeReveals() {
    const targets = document.querySelectorAll('.reveal-up:not(.is-visible)');
    if (!targets.length) return;

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
    }

    targets.forEach((el) => revealObserver.observe(el));
  }

  // Event Listeners Wiring
  function bindEvents() {
    document.getElementById('lighting-toggle')?.addEventListener('click', toggleLighting);
    document.getElementById('hero-lighting-btn')?.addEventListener('click', toggleLighting);
    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

    document.getElementById('catalog-search')?.addEventListener('input', (e) => {
      uiState.search = e.target.value;
      renderCatalog();
    });

    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      uiState.sort = e.target.value;
      renderCatalog();
    });

    document.getElementById('category-tabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      document.querySelectorAll('#category-tabs .filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      uiState.category = tab.dataset.category;
      renderCatalog();
    });

    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      uiState.category = 'All';
      uiState.search = '';
      uiState.sort = 'featured';
      const searchInput = document.getElementById('catalog-search');
      const sortSelect = document.getElementById('sort-select');
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      document.querySelectorAll('#category-tabs .filter-tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.category === 'All');
      });
      renderCatalog();
    });

    document.getElementById('product-grid')?.addEventListener('click', (e) => {
      const swatchBtn = e.target.closest('[data-action="select-finish"]');
      if (swatchBtn) {
        const pid = swatchBtn.dataset.productId;
        const fIdx = Number(swatchBtn.dataset.finishIndex);
        uiState.selectedFinishIndex[pid] = fIdx;
        renderCatalog();
        return;
      }

      const addBtn = e.target.closest('[data-action="add-to-cart"]');
      if (addBtn) {
        addToCart(addBtn.dataset.productId);
        return;
      }

      const detailTrigger = e.target.closest('[data-action="open-detail"]');
      if (detailTrigger) {
        openProductModal(detailTrigger.dataset.productId);
      }
    });

    document.getElementById('modal-swatch-row')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-modal-finish-index]');
      if (!btn || !uiState.activeModalProductId) return;
      const fIdx = Number(btn.dataset.modalFinishIndex);
      uiState.selectedFinishIndex[uiState.activeModalProductId] = fIdx;
      renderCatalog();
      openProductModal(uiState.activeModalProductId);
    });

    document.getElementById('modal-add-to-cart')?.addEventListener('click', () => {
      if (uiState.activeModalProductId) {
        addToCart(uiState.activeModalProductId);
        closeProductModal();
      }
    });

    document.getElementById('close-product-modal')?.addEventListener('click', closeProductModal);
    document.getElementById('product-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'product-modal') closeProductModal();
    });

    document.getElementById('editorial-gallery')?.addEventListener('click', (e) => {
      const tile = e.target.closest('.gallery-tile');
      if (!tile) return;
      openLightbox(Number(tile.dataset.index));
    });

    document.getElementById('close-lightbox-btn')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightbox-modal') closeLightbox();
    });

    document.getElementById('cart-trigger-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cart-drawer')?.addEventListener('click', (e) => {
      if (e.target.id === 'cart-drawer') closeCartDrawer();
    });

    document.getElementById('cart-items-container')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;
      const key = btn.dataset.lineKey;
      if (btn.dataset.cartAction === 'inc') updateCartQty(key, 1);
      if (btn.dataset.cartAction === 'dec') updateCartQty(key, -1);
    });

    document.getElementById('checkout-btn')?.addEventListener('click', checkoutCart);

    document.getElementById('area-slider')?.addEventListener('input', (e) => {
      db.preferences.floorArea = Number(e.target.value);
      Database.save(db);
      renderDashboard();
    });

    document.getElementById('auth-trigger-btn')?.addEventListener('click', openAuthModal);
    document.getElementById('close-auth-btn')?.addEventListener('click', closeAuthModal);
    document.getElementById('auth-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'auth-modal') closeAuthModal();
    });

    document.querySelectorAll('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        uiState.authMode = tab.dataset.authMode;
        const isRegister = uiState.authMode === 'register';
        document.getElementById('auth-name-group')?.classList.toggle('hidden', !isRegister);
        const submitBtn = document.getElementById('auth-submit-btn');
        if (submitBtn) submitBtn.textContent = isRegister ? 'Create Account' : 'Enter Atelier';
      });
    });

    document.getElementById('auth-form')?.addEventListener('submit', handleAuthSubmit);
    document.getElementById('logout-btn')?.addEventListener('click', logoutUser);

    document.getElementById('open-admin-btn')?.addEventListener('click', openAdminModal);
    document.getElementById('footer-admin-link')?.addEventListener('click', openAdminModal);
    document.getElementById('close-admin-btn')?.addEventListener('click', closeAdminModal);
    document.getElementById('admin-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'admin-modal') closeAdminModal();
    });

    document.querySelectorAll('.admin-subtab').forEach((subtab) => {
      subtab.addEventListener('click', () => {
        document.querySelectorAll('.admin-subtab').forEach((s) => s.classList.remove('active'));
        subtab.classList.add('active');
        const target = subtab.dataset.adminTab;
        document.getElementById('admin-inventory-panel')?.classList.toggle('hidden', target !== 'inventory');
        document.getElementById('admin-orders-panel')?.classList.toggle('hidden', target !== 'orders');
      });
    });

    document.getElementById('admin-add-form')?.addEventListener('submit', handleAdminAddProduct);

    document.getElementById('admin-inventory-tbody')?.addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-delete-product]');
      if (!delBtn) return;
      deleteProduct(delBtn.dataset.deleteProduct);
    });

    document.getElementById('reset-db-btn')?.addEventListener('click', () => {
      db = Database.reset();
      db.products.forEach((p) => {
        uiState.selectedFinishIndex[p.id] = 0;
      });
      applyVisualModes();
      renderCatalog();
      renderCart();
      renderDashboard();
      renderAdminTables();
      syncAuthUI();
      showToast('Database reset to initial Dream Home seed state');
    });

    document.getElementById('footer-newsletter-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('footer-newsletter-email');
      if (input && input.value.trim()) {
        showToast(`Subscribed ${input.value.trim()} to Dream Home Monograph`);
        input.value = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeLightbox();
        closeCartDrawer();
        closeAuthModal();
        closeAdminModal();
      }
    });
  }

  function init() {
    applyVisualModes();
    renderCatalog();
    renderCart();
    renderDashboard();
    renderAdminTables();
    syncAuthUI();
    bindEvents();
    observeReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();