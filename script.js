/**
 * DREAM HOME — Flagship Architecture & Minimalist Interior Application
 * Features:
 * - LocalStorage Relational Database Engine (Products, Users, Session, Cart, Orders)
 * - Dual-Axis Visual State: Dark/Light UI Theme + Daylight (5600K) / Evening (2400K) Lighting Preview
 * - Interactive Finish Swatches with real-time MAD price adjustments
 * - Live Search, Category Filter & Sorting
 * - Persistent Acquisition Bag & Checkout Order Recording
 * - Interactive Studio Valuation Dashboard & Admin CRUD Console
 */

(() => {
  'use strict';

  /* ========================================================================
     1. SEED DATA & RELATIONAL DATABASE LAYER (localStorage)
     ======================================================================== */
  const DB_KEY = 'DREAM_HOME_FLAGSHIP_DB_V1';

  const EXTRA_ARCH_IMAGES = [
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85'
  ];

  const SEED_PRODUCTS = [
    {
      id: 'dh-01',
      title: 'Taza Monolith Travertine Table',
      category: 'Dining',
      basePrice: 34500,
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85',
      description: 'Hand-quarried Moroccan vein-cut travertine dining table resting on twin architectural plinths.',
      dimensions: '260 cm × 105 cm × 75 cm · 185 kg',
      finishes: [
        {
          name: 'Honed Silver Travertine',
          colorName: 'Silver Limestone',
          hex: '#cfc9be',
          delta: 0,
          image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Warm Roman Noce',
          colorName: 'Warm Walnut Noce',
          hex: '#8b735b',
          delta: 2800,
          image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Smoked Atlas Basalt',
          colorName: 'Obsidian Basalt',
          hex: '#383634',
          delta: 4200,
          image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-02',
      title: 'Alabaster Horizon Suspension',
      category: 'Lighting',
      basePrice: 14800,
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85',
      description: 'Translucent carved Spanish alabaster bar with integrated dim-to-warm 2400K–3000K architectural LED core.',
      dimensions: '160 cm × 14 cm · CRI 97+',
      finishes: [
        {
          name: 'Brushed Aged Brass',
          colorName: 'Warm Aged Brass',
          hex: '#b5945b',
          delta: 0,
          image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Blackened Bronze',
          colorName: 'Dark Bronze',
          hex: '#2b2623',
          delta: 1200,
          image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Raw Brushed Steel',
          colorName: 'Brushed Steel',
          hex: '#9ca0a4',
          delta: 0,
          image: 'https://images.unsplash.com/photo-1524484485831-a35ffc0dd157?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-03',
      title: 'Anfa Low-Profile Linen Sofa',
      category: 'Living',
      basePrice: 46000,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85',
      description: 'Deep modular lounge seating framed in kiln-dried Atlas cedar with heavyweight Belgian raw flax upholstery.',
      dimensions: '310 cm × 112 cm × 68 cm',
      finishes: [
        {
          name: 'Raw Limestone Flax',
          colorName: 'Cream Flax',
          hex: '#e5dfd3',
          delta: 0,
          image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Tadelakt Ochre Bouclé',
          colorName: 'Terracotta Ochre',
          hex: '#b78963',
          delta: 3500,
          image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Charcoal Wool Felt',
          colorName: 'Charcoal Slate',
          hex: '#2c2b29',
          delta: 2900,
          image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-04',
      title: 'Marrakech Tadelakt Acoustic Wall Panels',
      category: 'Surfaces',
      basePrice: 9200,
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      description: 'Modular lime-plaster architectural relief panels engineered to soften gallery reverberation (price per 3 m² set).',
      dimensions: '300 cm × 100 cm × 3.5 cm (Set of 3)',
      finishes: [
        {
          name: 'Chalk White Lime',
          colorName: 'Alabaster White',
          hex: '#f0ede6',
          delta: 0,
          image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Desert Terracotta',
          colorName: 'Atlas Terracotta',
          hex: '#a86548',
          delta: 950,
          image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Obsidian Mineral',
          colorName: 'Mineral Charcoal',
          hex: '#232220',
          delta: 1400,
          image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-05',
      title: 'Rabat Carved Cedar Lounge Chair',
      category: 'Living',
      basePrice: 16900,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=85',
      description: 'Sculpted solid cedar armchair joined with traditional mortise-and-tenon joinery and full-grain saddle leather.',
      dimensions: '78 cm × 82 cm × 71 cm',
      finishes: [
        {
          name: 'Natural Oiled Cedar',
          colorName: 'Warm Cedar',
          hex: '#9e7652',
          delta: 0,
          image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Shou Sugi Charred Cedar',
          colorName: 'Charred Ebony',
          hex: '#24201d',
          delta: 1800,
          image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Bleached Sand Oak',
          colorName: 'Sand Oak',
          hex: '#cbb699',
          delta: 1100,
          image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'dh-06',
      title: 'Solstice Totem Floor Lamp',
      category: 'Lighting',
      basePrice: 11400,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85',
      description: 'Monolithic limestone cylinder emitting an indirect 2400K halo wash across textured plaster walls.',
      dimensions: 'Ø 22 cm × 148 cm · Touch Dimmer',
      finishes: [
        {
          name: 'Taza Cream Limestone',
          colorName: 'Cream Limestone',
          hex: '#dcd5c7',
          delta: 0,
          image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85'
        },
        {
          name: 'Volcanic Basalt',
          colorName: 'Basalt Black',
          hex: '#343331',
          delta: 1300,
          image: 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    }
  ];

  const GALLERY_STUDIES = [
    {
      tag: '01 / ANFA PAVILION',
      title: 'Sunken Limestone Salon — Casablanca',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85'
    },
    {
      tag: '02 / PALMERAIE RESIDENCE',
      title: 'Monolithic Travertine Culinary Block — Marrakech',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85'
    },
    {
      tag: '03 / RABAT COURTYARD',
      title: '2400K Warm Alabaster Gallery — Rabat',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85'
    }
  ];

  const Database = {
    load() {
      try {
        const raw = localStorage.getItem(DB_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.products)) {
            parsed.products = parsed.products.map((prod) => {
              const seedMatch = SEED_PRODUCTS.find((s) => s.id === prod.id);
              if (!seedMatch) return prod;
              const mergedFinishes = (prod.finishes || seedMatch.finishes).map((f, idx) => {
                const seedFin = seedMatch.finishes[idx] || {};
                return {
                  ...seedFin,
                  ...f,
                  colorName: f.colorName || seedFin.colorName || f.name,
                  image: f.image || seedFin.image || prod.image || seedMatch.image
                };
              });
              return {
                ...seedMatch,
                ...prod,
                image: prod.image || seedMatch.image,
                finishes: mergedFinishes
              };
            });
          }
          return parsed;
        }
      } catch (err) {
        console.warn('Database read fallback triggered:', err);
      }
      return this.seed();
    },

    seed() {
      const initial = {
        products: SEED_PRODUCTS,
        users: [
          {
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
            id: 'DH-2026-884',
            client: 'Yasmine El Alami',
            itemCount: 2,
            total: 49300,
            date: '2026-12-02'
          }
        ],
        preferences: {
          theme: 'light',
          lighting: 'day'
        }
      };
      this.save(initial);
      return initial;
    },

    save(state) {
      localStorage.setItem(DB_KEY, JSON.stringify(state));
    }
  };

  let db = Database.load();

  /* ========================================================================
     2. APPLICATION RUNTIME STATE
     ======================================================================== */
  const uiState = {
    category: 'All',
    searchQuery: '',
    sortBy: 'featured',
    selectedFinishes: {}, // { [productId]: finishIndex }
    activeModalProductId: null,
    authMode: 'login'
  };

  // Initialize default swatch selections
  db.products.forEach((p) => {
    uiState.selectedFinishes[p.id] = 0;
  });

  /* ========================================================================
     3. FORMATTING & UTILITY HELPERS
     ======================================================================== */
  const formatMAD = (amount) =>
    `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(amount)} MAD`;

  const getActiveFinish = (product) => {
    const idx = uiState.selectedFinishes[product.id] ?? 0;
    return product.finishes[idx] || product.finishes[0];
  };

  const getProductImage = (product) => {
    const finish = getActiveFinish(product);
    return (finish && finish.image) || product.image;
  };

  const getProductPrice = (product) => {
    const finish = getActiveFinish(product);
    return product.basePrice + (finish ? finish.delta : 0);
  };

  const showToast = (message) => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };

  /* ========================================================================
     4. THEME & 2400K ARCHITECTURAL LIGHTING PREVIEW CONTROLS
     ======================================================================== */
  const applyVisualPreferences = () => {
    const { theme, lighting } = db.preferences;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-lighting', lighting);

    const isNight = lighting === 'night';
    document.getElementById('lighting-toggle').setAttribute('aria-pressed', String(isNight));
    document.getElementById('lighting-label').textContent = isNight
      ? 'Evening 2400K'
      : 'Daylight 5600K';
    document.getElementById('hero-lighting-btn').textContent = isNight
      ? 'Switch to 5600K Daylight'
      : 'Preview 2400K Evening Glow';
    document.getElementById('hero-kelvin-readout').textContent = isNight
      ? 'Warm Architectural Glow · 2400K'
      : 'Natural Daylight · 5600K';
    document.getElementById('modal-lighting-tag').textContent = isNight
      ? '2400K Warm Evening Lighting'
      : '5600K Natural Daylight';
    const footerLightingEl = document.getElementById('footer-lighting-status');
    if (footerLightingEl) {
      footerLightingEl.textContent = isNight
        ? '2400K Warm Evening'
        : '5600K Daylight';
    }
  };

  const toggleLighting = () => {
    db.preferences.lighting = db.preferences.lighting === 'day' ? 'night' : 'day';
    Database.save(db);
    applyVisualPreferences();
    showToast(
      db.preferences.lighting === 'night'
        ? '2400K warm evening architectural lighting engaged.'
        : '5600K natural daylight calibration restored.'
    );
  };

  const toggleTheme = () => {
    db.preferences.theme = db.preferences.theme === 'light' ? 'dark' : 'light';
    Database.save(db);
    applyVisualPreferences();
  };

  /* ========================================================================
     5. CATALOG RENDERING, SEARCH, FILTER & FINISH SWATCHES
     ======================================================================== */
  const getFilteredProducts = () => {
    const q = uiState.searchQuery.trim().toLowerCase();

    let items = db.products.filter((product) => {
      const matchesCat = uiState.category === 'All' || product.category === uiState.category;
      const finishNames = product.finishes.map((f) => f.name.toLowerCase()).join(' ');
      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        finishNames.includes(q);
      return matchesCat && matchesSearch;
    });

    if (uiState.sortBy === 'price-asc') {
      items = [...items].sort((a, b) => getProductPrice(a) - getProductPrice(b));
    } else if (uiState.sortBy === 'price-desc') {
      items = [...items].sort((a, b) => getProductPrice(b) - getProductPrice(a));
    }

    return items;
  };

  const renderCatalog = () => {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-search-state');
    const items = getFilteredProducts();

    grid.innerHTML = '';

    if (items.length === 0) {
      emptyState.classList.remove('hidden');
      return;
    }
    emptyState.classList.add('hidden');

    items.forEach((product) => {
      const selectedIdx = uiState.selectedFinishes[product.id] ?? 0;
      const activeFinish = getActiveFinish(product);
      const currentPrice = getProductPrice(product);
      const activeImage = getProductImage(product);

      const card = document.createElement('article');
      card.className = 'product-card';

      const swatchesHTML = product.finishes
        .map(
          (finish, idx) => `
            <button
              type="button"
              class="swatch-chip-btn ${idx === selectedIdx ? 'active' : ''}"
              data-action="select-swatch"
              data-product-id="${product.id}"
              data-finish-idx="${idx}"
              aria-pressed="${idx === selectedIdx}"
            >
              <span class="swatch-dot" style="background-color: ${finish.hex};"></span>
              <span>${finish.colorName || finish.name}</span>
            </button>
          `
        )
        .join('');

      card.innerHTML = `
        <div class="card-media" data-action="inspect" data-product-id="${product.id}">
          <img src="${activeImage}" alt="${product.title} — ${activeFinish.colorName || activeFinish.name}" loading="lazy" />
          <div class="card-lighting-overlay"></div>
          <span class="card-category-tag">${product.category}</span>
        </div>
        <div class="card-body">
          <div class="card-top-row">
            <h3 class="card-title" data-action="inspect" data-product-id="${product.id}">${product.title}</h3>
            <span class="card-price">${formatMAD(currentPrice)}</span>
          </div>
          <p class="card-desc">${product.description}</p>

          <div class="swatch-section">
            <div class="swatch-label-row">
              <span>Finish: <strong>${activeFinish.name}</strong></span>
              ${activeFinish.delta > 0 ? `<span>+${formatMAD(activeFinish.delta)}</span>` : '<span>Included</span>'}
            </div>
            <div class="swatch-row">${swatchesHTML}</div>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-product-id="${product.id}">
              Add to Bag
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-action="inspect" data-product-id="${product.id}">
              Inspect
            </button>
          </div>
        </div>
      `;

      grid.appendChild(card);
    });
  };

  /* ========================================================================
     6. PRODUCT DETAIL MODAL & LIGHTBOX GALLERY
     ======================================================================== */
  const getFinishImages = (product, finish) => {
    const primary = (finish && finish.image) || product.image;
    const otherFinishes = (product.finishes || [])
      .map((f) => f.image)
      .filter((img) => img && img !== primary);
    const pool = [...otherFinishes, ...EXTRA_ARCH_IMAGES].filter((img) => img && img !== primary);
    return [primary, ...pool.slice(0, 3)];
  };

  const openProductModal = (productId, thumbIdx = 0) => {
    const product = db.products.find((p) => p.id === productId);
    if (!product) return;

    uiState.activeModalProductId = productId;
    const selectedIdx = uiState.selectedFinishes[product.id] ?? 0;
    const activeFinish = getActiveFinish(product);
    const images = getFinishImages(product, activeFinish);
    const safeThumbIdx = Math.max(0, Math.min(thumbIdx, images.length - 1));
    const activeImage = images[safeThumbIdx] || getProductImage(product);

    document.getElementById('modal-product-img').src = activeImage;
    document.getElementById('modal-product-img').alt = `${product.title} — ${activeFinish.colorName || activeFinish.name}`;
    document.getElementById('modal-product-category').textContent = product.category;
    document.getElementById('modal-product-title').textContent = product.title;
    document.getElementById('modal-product-price').textContent = formatMAD(getProductPrice(product));
    document.getElementById('modal-product-desc').textContent = product.description;
    document.getElementById('modal-selected-finish').textContent = `${activeFinish.colorName || ''} · ${activeFinish.name}`.replace(/^ · /, '');
    document.getElementById('modal-product-specs').textContent = `Architectural Specification: ${product.dimensions}`;

    const thumbsStrip = document.getElementById('modal-thumbs-strip');
    if (thumbsStrip) {
      thumbsStrip.innerHTML = images
        .map(
          (imgUrl, idx) => `
          <button
            type="button"
            class="modal-thumb-btn ${idx === safeThumbIdx ? 'active' : ''}"
            data-modal-thumb-idx="${idx}"
            aria-label="View image ${idx + 1}"
          >
            <img src="${imgUrl}" alt="${product.title} view ${idx + 1}" />
          </button>
        `
        )
        .join('');
    }

    const swatchRow = document.getElementById('modal-swatch-row');
    swatchRow.innerHTML = product.finishes
      .map(
        (f, idx) => `
        <button
          type="button"
          class="swatch-chip-btn ${idx === selectedIdx ? 'active' : ''}"
          data-modal-finish-idx="${idx}"
          aria-pressed="${idx === selectedIdx}"
        >
          <span class="swatch-dot" style="background-color: ${f.hex};"></span>
          <span>${f.colorName || f.name}${f.delta ? ` (+${formatMAD(f.delta)})` : ''}</span>
        </button>
      `
      )
      .join('');

    document.getElementById('product-modal').classList.remove('hidden');
  };

  /* ========================================================================
     7. SHOPPING CART & CHECKOUT FLOW
     ======================================================================== */
  const getProductColorOptions = (product) => {
    if (product.finishes && product.finishes.length > 0) {
      return product.finishes.map((f, idx) => ({
        idx,
        colorName: f.colorName || f.name,
        finishName: f.name,
        hex: f.hex,
        unitPrice: product.basePrice + (f.delta || 0),
        image: f.image || product.image
      }));
    }
    return [
      {
        idx: 0,
        colorName: 'Standard',
        finishName: 'Standard',
        hex: '#cfc9be',
        unitPrice: product.basePrice,
        image: product.image
      }
    ];
  };

  const addToCart = (productId) => {
    const product = db.products.find((p) => p.id === productId);
    if (!product) return;

    const finishIdx = uiState.selectedFinishes[product.id] ?? 0;
    const finish = product.finishes[finishIdx] || product.finishes[0];
    const unitPrice = getProductPrice(product);
    const colorName = (finish && (finish.colorName || finish.name)) || 'Standard';
    const finishName = (finish && finish.name) || 'Standard';
    const activeImg = getProductImage(product);
    const cartKey = `${product.id}::${finishIdx}`;

    const existing = db.cart.find((item) => item.key === cartKey);
    if (existing) {
      existing.qty += 1;
    } else {
      db.cart.push({
        key: cartKey,
        productId: product.id,
        title: product.title,
        finishIdx,
        colorName,
        finishName,
        unitPrice,
        image: activeImg,
        qty: 1
      });
    }

    Database.save(db);
    renderCart();
    renderDashboard();
    showToast(`Added "${product.title}" (${colorName}) to bag.`);
  };

  const renderCart = () => {
    const container = document.getElementById('cart-items-container');
    const countBadge = document.getElementById('cart-count');
    const subtotalEl = document.getElementById('cart-subtotal');

    const totalItems = db.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = db.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

    countBadge.textContent = totalItems;
    subtotalEl.textContent = formatMAD(subtotal);

    if (db.cart.length === 0) {
      container.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">Your acquisition bag is currently empty.</p>`;
      return;
    }

    container.innerHTML = db.cart
      .map((item) => {
        const product = db.products.find((p) => p.id === item.productId);
        const colorOptions = product
          ? getProductColorOptions(product)
          : [
              {
                idx: item.finishIdx ?? 0,
                colorName: item.colorName || item.finishName || 'Standard',
                hex: '#cfc9be',
                unitPrice: item.unitPrice,
                image: item.image
              }
            ];

        const colorSwatchesHTML = colorOptions
          .map(
            (opt) => `
            <button
              type="button"
              class="cart-color-chip ${opt.idx === (item.finishIdx ?? 0) ? 'active' : ''}"
              data-cart-op="set-color"
              data-cart-key="${item.key}"
              data-color-idx="${opt.idx}"
              aria-pressed="${opt.idx === (item.finishIdx ?? 0)}"
            >
              <span class="swatch-dot" style="background-color: ${opt.hex};"></span>
              <span>${opt.colorName}</span>
            </button>
          `
          )
          .join('');

        return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title} — ${item.colorName || item.finishName}" />
          <div>
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-meta">${item.colorName || item.finishName} · ${formatMAD(item.unitPrice)}</div>
            <div class="cart-color-picker">
              <span class="cart-color-label">Order Color: <strong>${item.colorName || item.finishName}</strong></span>
              <div class="cart-color-swatches">${colorSwatchesHTML}</div>
            </div>
            <div class="cart-qty-row">
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-cart-op="dec" data-cart-key="${item.key}">−</button>
                <span style="padding: 0 0.5rem; font-size: 0.82rem;">${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-op="inc" data-cart-key="${item.key}">+</button>
              </div>
              <button type="button" class="nav-link" style="font-size: 0.72rem;" data-cart-op="remove" data-cart-key="${item.key}">
                Remove
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join('');
  };

  const handleCheckout = () => {
    if (db.cart.length === 0) {
      showToast('Select at least one piece before confirming a commission.');
      return;
    }

    const total = db.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const itemCount = db.cart.reduce((sum, item) => sum + item.qty, 0);
    const clientName = db.session ? db.session.name : 'Private Guest Client';
    const orderItems = db.cart.map((item) => ({
      title: item.title,
      colorName: item.colorName || item.finishName,
      qty: item.qty,
      unitPrice: item.unitPrice,
      image: item.image
    }));

    const orderRecord = {
      id: `DH-2026-${Math.floor(100 + Math.random() * 900)}`,
      client: clientName,
      itemCount,
      total,
      items: orderItems,
      date: new Date().toISOString().slice(0, 10)
    };

    db.orders.unshift(orderRecord);
    db.cart = [];
    Database.save(db);

    renderCart();
    renderDashboard();
    renderAdminTables();
    document.getElementById('cart-drawer').classList.add('hidden');
    showToast(`Commission ${orderRecord.id} confirmed (${formatMAD(total)}).`);
  };

  /* ========================================================================
     8. INTERACTIVE STUDIO DASHBOARD & ADMIN CONSOLE
     ======================================================================== */
  const renderDashboard = () => {
    const totalCatalogValue = db.products.reduce((sum, p) => sum + p.basePrice, 0);
    const cartValue = db.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const cartCount = db.cart.reduce((sum, item) => sum + item.qty, 0);
    const settledRevenue = db.orders.reduce((sum, o) => sum + o.total, 0);

    document.getElementById('dash-total-catalog-value').textContent = formatMAD(totalCatalogValue);
    document.getElementById('dash-sku-count').textContent = `${db.products.length} active bespoke editions`;
    document.getElementById('dash-cart-value').textContent = formatMAD(cartValue);
    document.getElementById('dash-cart-items').textContent = `${cartCount} pieces selected`;
    document.getElementById('dash-orders-count').textContent = db.orders.length;
    document.getElementById('dash-orders-revenue').textContent = `${formatMAD(settledRevenue)} settled`;

    // Build dynamic category distribution bars
    const categories = ['Living', 'Dining', 'Lighting', 'Surfaces'];
    const chartContainer = document.getElementById('category-chart');
    const maxVal = Math.max(
      1,
      ...categories.map((cat) =>
        db.products.filter((p) => p.category === cat).reduce((s, p) => s + p.basePrice, 0)
      )
    );

    chartContainer.innerHTML = categories
      .map((cat) => {
        const catTotal = db.products
          .filter((p) => p.category === cat)
          .reduce((s, p) => s + p.basePrice, 0);
        const pct = Math.round((catTotal / maxVal) * 100);
        return `
          <div class="chart-row">
            <div class="chart-meta">
              <span>${cat}</span>
              <strong>${formatMAD(catTotal)}</strong>
            </div>
            <div class="chart-track">
              <div class="chart-fill" style="width: ${pct}%;"></div>
            </div>
          </div>
        `;
      })
      .join('');
  };

  const renderAdminTables = () => {
    const invBody = document.getElementById('admin-inventory-tbody');
    invBody.innerHTML = db.products
      .map(
        (p) => `
        <tr>
          <td><strong>${p.title}</strong></td>
          <td>${p.category}</td>
          <td>${formatMAD(p.basePrice)}</td>
          <td>
            <button type="button" class="btn btn-outline btn-sm" data-delete-product="${p.id}">Delete</button>
          </td>
        </tr>
      `
      )
      .join('');

    const ordersBody = document.getElementById('admin-orders-tbody');
    ordersBody.innerHTML = db.orders
      .map((o) => {
        const firstImg = (o.items && o.items[0] && o.items[0].image) || SEED_PRODUCTS[0].image;
        const firstColor = (o.items && o.items[0] && o.items[0].colorName) ? ` (${o.items[0].colorName})` : '';
        return `
        <tr>
          <td><code>${o.id}</code></td>
          <td>${o.client}</td>
          <td>
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <img src="${firstImg}" alt="${o.id}" class="order-preview-thumb" />
              <span>${o.itemCount} pcs${firstColor}</span>
            </div>
          </td>
          <td><strong>${formatMAD(o.total)}</strong></td>
        </tr>
      `;
      })
      .join('');
  };

  /* ========================================================================
     9. AUTHENTICATION (LOGIN / REGISTER)
     ======================================================================== */
  const syncAuthUI = () => {
    const headerName = document.getElementById('header-user-name');
    const loggedOutView = document.getElementById('auth-logged-out-view');
    const loggedInView = document.getElementById('auth-logged-in-view');

    if (db.session) {
      headerName.textContent = db.session.name.split(' ')[0];
      loggedOutView.classList.add('hidden');
      loggedInView.classList.remove('hidden');
      document.getElementById('profile-display-name').textContent = db.session.name;
      document.getElementById('profile-display-email').textContent = db.session.email;
      document.getElementById('profile-display-role').textContent = db.session.role;
    } else {
      headerName.textContent = 'Sign In';
      loggedOutView.classList.remove('hidden');
      loggedInView.classList.add('hidden');
    }
  };

  /* ========================================================================
     10. EVENT LISTENERS & SCROLL REVEAL OBSERVER
     ======================================================================== */
  const bindEvents = () => {
    // Theme & Lighting Toggles
    document.getElementById('lighting-toggle').addEventListener('click', toggleLighting);
    document.getElementById('hero-lighting-btn').addEventListener('click', toggleLighting);
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Search, Filter & Sort
    document.getElementById('catalog-search').addEventListener('input', (e) => {
      uiState.searchQuery = e.target.value;
      renderCatalog();
    });

    document.getElementById('sort-select').addEventListener('change', (e) => {
      uiState.sortBy = e.target.value;
      renderCatalog();
    });

    document.getElementById('category-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-tab');
      if (!btn) return;
      document.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      uiState.category = btn.dataset.category;
      renderCatalog();
    });

    document.getElementById('reset-filters-btn').addEventListener('click', () => {
      uiState.category = 'All';
      uiState.searchQuery = '';
      document.getElementById('catalog-search').value = '';
      document.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.category === 'All');
      });
      renderCatalog();
    });

    // Catalog Grid Delegation (Swatches, Inspect Modal, Add to Cart)
    document.getElementById('product-grid').addEventListener('click', (e) => {
      const swatchBtn = e.target.closest('[data-action="select-swatch"]');
      if (swatchBtn) {
        const { productId, finishIdx } = swatchBtn.dataset;
        uiState.selectedFinishes[productId] = Number(finishIdx);
        renderCatalog();
        return;
      }

      const addBtn = e.target.closest('[data-action="add-cart"]');
      if (addBtn) {
        addToCart(addBtn.dataset.productId);
        return;
      }

      const inspectTarget = e.target.closest('[data-action="inspect"]');
      if (inspectTarget) {
        openProductModal(inspectTarget.dataset.productId);
      }
    });

    // Product Modal Swatches, Thumbnails & Add
    document.getElementById('modal-swatch-row').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-modal-finish-idx]');
      if (!btn || !uiState.activeModalProductId) return;
      uiState.selectedFinishes[uiState.activeModalProductId] = Number(btn.dataset.modalFinishIdx);
      renderCatalog();
      openProductModal(uiState.activeModalProductId, 0);
    });

    const thumbsStripEl = document.getElementById('modal-thumbs-strip');
    if (thumbsStripEl) {
      thumbsStripEl.addEventListener('click', (e) => {
        const thumbBtn = e.target.closest('[data-modal-thumb-idx]');
        if (!thumbBtn || !uiState.activeModalProductId) return;
        openProductModal(uiState.activeModalProductId, Number(thumbBtn.dataset.modalThumbIdx));
      });
    }

    document.getElementById('modal-add-to-cart').addEventListener('click', () => {
      if (uiState.activeModalProductId) {
        addToCart(uiState.activeModalProductId);
        document.getElementById('product-modal').classList.add('hidden');
      }
    });

    document.getElementById('close-product-modal').addEventListener('click', () => {
      document.getElementById('product-modal').classList.add('hidden');
    });

    // Editorial Lightbox Gallery
    document.getElementById('editorial-gallery').addEventListener('click', (e) => {
      const tile = e.target.closest('.gallery-tile');
      if (!tile) return;
      const study = GALLERY_STUDIES[Number(tile.dataset.index)];
      if (!study) return;
      document.getElementById('lightbox-img').src = study.image;
      document.getElementById('lightbox-tag').textContent = study.tag;
      document.getElementById('lightbox-title').textContent = study.title;
      document.getElementById('lightbox-modal').classList.remove('hidden');
    });

    document.getElementById('close-lightbox-btn').addEventListener('click', () => {
      document.getElementById('lightbox-modal').classList.add('hidden');
    });

    // Shopping Bag Drawer
    const cartDrawer = document.getElementById('cart-drawer');
    document.getElementById('cart-trigger-btn').addEventListener('click', () => {
      cartDrawer.classList.remove('hidden');
    });
    document.getElementById('close-cart-btn').addEventListener('click', () => {
      cartDrawer.classList.add('hidden');
    });
    document.getElementById('checkout-btn').addEventListener('click', handleCheckout);

    document.getElementById('cart-items-container').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-op]');
      if (!btn) return;
      const { cartOp, cartKey } = btn.dataset;
      const idx = db.cart.findIndex((i) => i.key === cartKey);
      if (idx === -1) return;

      if (cartOp === 'set-color') {
        const targetColorIdx = Number(btn.dataset.colorIdx);
        const currentItem = db.cart[idx];
        const product = db.products.find((p) => p.id === currentItem.productId);
        if (product) {
          const options = getProductColorOptions(product);
          const chosen = options.find((o) => o.idx === targetColorIdx) || options[0];
          const newKey = `${product.id}::${chosen.idx}`;
          const existingSame = db.cart.find((other, i) => i !== idx && other.key === newKey);
          if (existingSame) {
            existingSame.qty += currentItem.qty;
            db.cart.splice(idx, 1);
          } else {
            currentItem.key = newKey;
            currentItem.finishIdx = chosen.idx;
            currentItem.colorName = chosen.colorName;
            currentItem.finishName = chosen.finishName;
            currentItem.unitPrice = chosen.unitPrice;
            currentItem.image = chosen.image;
          }
          uiState.selectedFinishes[product.id] = chosen.idx;
          renderCatalog();
        }
      }
      if (cartOp === 'inc') db.cart[idx].qty += 1;
      if (cartOp === 'dec') {
        db.cart[idx].qty -= 1;
        if (db.cart[idx].qty <= 0) db.cart.splice(idx, 1);
      }
      if (cartOp === 'remove') db.cart.splice(idx, 1);

      Database.save(db);
      renderCart();
      renderDashboard();
    });

    // Spatial Floor Area Estimator Slider
    document.getElementById('area-slider').addEventListener('input', (e) => {
      const sqm = Number(e.target.value);
      document.getElementById('area-readout').textContent = `${sqm} m²`;
      document.getElementById('turnkey-estimate').textContent = formatMAD(sqm * 1800);
    });

    // Auth Modal & Form
    const authModal = document.getElementById('auth-modal');
    document.getElementById('auth-trigger-btn').addEventListener('click', () => {
      authModal.classList.remove('hidden');
    });
    document.getElementById('close-auth-btn').addEventListener('click', () => {
      authModal.classList.add('hidden');
    });

    document.querySelectorAll('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        uiState.authMode = tab.dataset.authMode;
        const isRegister = uiState.authMode === 'register';
        document.getElementById('auth-name-group').classList.toggle('hidden', !isRegister);
        document.getElementById('auth-submit-btn').textContent = isRegister
          ? 'Register Client Profile'
          : 'Enter Atelier';
      });
    });

    document.getElementById('auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim().toLowerCase();
      const password = document.getElementById('auth-password').value;

      if (uiState.authMode === 'register') {
        const name = document.getElementById('auth-name').value.trim() || 'Private Client';
        if (db.users.some((u) => u.email === email)) {
          showToast('An account with this email already exists.');
          return;
        }
        const newUser = { name, email, password, role: 'client' };
        db.users.push(newUser);
        db.session = { name: newUser.name, email: newUser.email, role: newUser.role };
        Database.save(db);
        syncAuthUI();
        authModal.classList.add('hidden');
        showToast(`Welcome to Dream Home, ${newUser.name}.`);
      } else {
        const found = db.users.find((u) => u.email === email && u.password === password);
        if (!found) {
          showToast('Invalid credentials. Try admin@dreamhome.ma / admin123');
          return;
        }
        db.session = { name: found.name, email: found.email, role: found.role };
        Database.save(db);
        syncAuthUI();
        authModal.classList.add('hidden');
        showToast(`Signed in as ${found.name}.`);
      }
    });

    document.getElementById('logout-btn').addEventListener('click', () => {
      db.session = null;
      Database.save(db);
      syncAuthUI();
      authModal.classList.add('hidden');
      showToast('Signed out of atelier session.');
    });

    // Admin Console Modal & CRUD Operations
    const adminModal = document.getElementById('admin-modal');
    document.getElementById('open-admin-btn').addEventListener('click', () => {
      renderAdminTables();
      adminModal.classList.remove('hidden');
    });
    document.getElementById('close-admin-btn').addEventListener('click', () => {
      adminModal.classList.add('hidden');
    });

    document.querySelectorAll('.admin-subtab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.admin-subtab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.adminTab;
        document.getElementById('admin-inventory-panel').classList.toggle('hidden', target !== 'inventory');
        document.getElementById('admin-orders-panel').classList.toggle('hidden', target !== 'orders');
      });
    });

    document.getElementById('admin-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const newProduct = {
        id: `dh-${Date.now()}`,
        title: document.getElementById('new-title').value.trim(),
        category: document.getElementById('new-category').value,
        basePrice: Number(document.getElementById('new-price').value),
        image: document.getElementById('new-image').value.trim(),
        description: document.getElementById('new-desc').value.trim(),
        dimensions: 'Bespoke Atelier Commission',
        finishes: [
          { name: 'Signature Natural Finish', hex: '#cfc9be', delta: 0 },
          { name: 'Smoked Bronze & Basalt', hex: '#2f2c29', delta: 2400 }
        ]
      };

      db.products.unshift(newProduct);
      uiState.selectedFinishes[newProduct.id] = 0;
      Database.save(db);

      e.target.reset();
      renderCatalog();
      renderDashboard();
      renderAdminTables();
      showToast(`"${newProduct.title}" committed to DreamHomeDB.`);
    });

    document.getElementById('admin-inventory-tbody').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-delete-product]');
      if (!delBtn) return;
      const id = delBtn.dataset.deleteProduct;
      db.products = db.products.filter((p) => p.id !== id);
      Database.save(db);
      renderCatalog();
      renderDashboard();
      renderAdminTables();
      showToast('Record removed from database.');
    });

    document.getElementById('reset-db-btn').addEventListener('click', () => {
      db = Database.seed();
      db.products.forEach((p) => {
        uiState.selectedFinishes[p.id] = 0;
      });
      applyVisualPreferences();
      renderCatalog();
      renderCart();
      renderDashboard();
      renderAdminTables();
      syncAuthUI();
      showToast('Database restored to initial seed state.');
    });

    // Footer Quick Admin Trigger & Monograph Dispatch Form
    const footerAdminBtn = document.getElementById('footer-admin-link');
    if (footerAdminBtn) {
      footerAdminBtn.addEventListener('click', () => {
        renderAdminTables();
        adminModal.classList.remove('hidden');
      });
    }

    const newsletterForm = document.getElementById('footer-newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('footer-newsletter-email');
        if (!emailInput || !emailInput.value.trim()) return;
        showToast(`Subscribed ${emailInput.value.trim()} to Dream Home dispatches.`);
        newsletterForm.reset();
      });
    }
  };

  /* ========================================================================
     11. INITIALIZE APPLICATION
     ======================================================================== */
  const init = () => {
    applyVisualPreferences();
    renderCatalog();
    renderCart();
    renderDashboard();
    renderAdminTables();
    syncAuthUI();
    bindEvents();

    // IntersectionObserver for smooth entrance animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
  };

  document.addEventListener('DOMContentLoaded', init);
})();
