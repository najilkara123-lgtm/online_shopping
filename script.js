/* ==========================================================================
   ApexBuy - Core Application Logic
   ========================================================================== */

// 1. Product Database (12 Detailed Sample Products)
const PRODUCTS = [
  {
    id: 'prod-001',
    name: 'Wireless ANC Headphones',
    price: 249.99,
    category: 'Electronics',
    rating: 4.8,
    reviews: 128,
    image: 'images/headphones.svg',
    description: 'Immerse yourself in pure high-fidelity sound. Features industry-leading Active Noise Cancellation (ANC), custom-engineered acoustic drivers, 40-hour playback duration, and ultra-plush memory foam cups for all-day comfort.',
    features: ['Hybrid ANC Technology', 'Up to 40 Hours Playback', 'Bluetooth 5.2 & Multipoint', 'Hi-Res Audio Certified']
  },
  {
    id: 'prod-002',
    name: 'Smart Fitness Watch',
    price: 189.99,
    category: 'Electronics',
    rating: 4.6,
    reviews: 94,
    image: 'images/watch.svg',
    description: 'Track your fitness metrics, check notifications, and keep in touch. Features 24/7 heart rate tracking, blood oxygen level monitoring, sleep cycle analysis, a bright OLED display, and 5 ATM swimming water resistance.',
    features: ['Heart Rate & SpO2 Monitor', '5 ATM Water Resistant', 'Customizable Retina Display', '7-Day Extended Battery Life']
  },
  {
    id: 'prod-003',
    name: 'Portable Bluetooth Speaker',
    price: 79.99,
    category: 'Electronics',
    rating: 4.5,
    reviews: 75,
    image: 'images/speaker.svg',
    description: 'Elevate your outdoor adventures with rich, immersive 360-degree audio. Encased in a rugged IPX7 waterproof housing with dual passive bass radiators, offering up to 12 hours of crystal clear playtime.',
    features: ['360° Surround Sound', 'IPX7 Rugged Waterproof', '12-Hour Continuous Battery', 'Dual-Driver Passive Bass']
  },
  {
    id: 'prod-004',
    name: 'Mechanical Gaming Keyboard',
    price: 129.99,
    category: 'Electronics',
    rating: 4.7,
    reviews: 112,
    image: 'images/keyboard.svg',
    description: 'Designed for professional typists and gamers alike. Built on hot-swappable tactile mechanical switches and featuring a sleek anodized aluminum plate frame with per-key custom RGB coloring profiles.',
    features: ['Hot-Swappable Blue Switches', 'Per-Key Custom RGB Glow', 'Anodized Aluminum Frame', 'Double-Shot PBT Keycaps']
  },
  {
    id: 'prod-005',
    name: 'Vintage Denim Jacket',
    price: 89.99,
    category: 'Fashion',
    rating: 4.4,
    reviews: 52,
    image: 'images/jacket.svg',
    description: 'A timeless wardrobe essential with a vintage profile. Crafted from heavy-duty organic indigo-dyed cotton denim, featuring reinforced double-needle stitching, double utility button pockets, and classic copper hardware.',
    features: ['100% Organic Heavy Cotton', 'Double Utility Chest Pockets', 'Vintage Cooper Button Caps', 'Adjustable Side Waist Tabs']
  },
  {
    id: 'prod-006',
    name: 'Classic Running Sneakers',
    price: 119.99,
    category: 'Fashion',
    rating: 4.7,
    reviews: 83,
    image: 'images/sneakers.svg',
    description: 'Engineered to provide maximum cushioning, support, and durability for short sprints or long runs. Featuring a shock-absorbing responsive midsole, breathable mesh panels, and high-traction rubber treads.',
    features: ['Air Cushion Shock Absorption', 'Highly Breathable Mesh Panels', 'Ortholite Ergonomic Insole', 'Abrasive-Resistant Tread Base']
  },
  {
    id: 'prod-007',
    name: 'Anti-Theft Travel Backpack',
    price: 69.99,
    category: 'Fashion',
    rating: 4.6,
    reviews: 142,
    image: 'images/backpack.svg',
    description: 'A minimalist commuting companion designed to keep your tech safe. Features hidden anti-theft zipper compartments, cut-resistant polyester construction, a padded laptop chamber, and an external USB charger port.',
    features: ['Hidden Security Lock Zippers', 'Padded 15.6" Laptop Compartment', 'Built-in USB Charging Port', 'Water-Resistant Shell fabric']
  },
  {
    id: 'prod-008',
    name: 'Polarized Aviator Sunglasses',
    price: 49.99,
    category: 'Fashion',
    rating: 4.5,
    reviews: 61,
    image: 'images/sunglasses.svg',
    description: 'Protect your vision in style. Equipped with multi-layered polarized TAC lenses that block glare and 100% of UV rays, housed inside a lightweight yet durable metallic gold alloy frame.',
    features: ['Polarized Anti-Glare Lenses', '100% UV400 Sun Blockage', 'Gold Alloy Metallic Framing', 'Flexible Comfort Spring Hinges']
  },
  {
    id: 'prod-009',
    name: 'Luxury Scented Candle',
    price: 24.99,
    category: 'Home & Living',
    rating: 4.8,
    reviews: 108,
    image: 'images/candle.svg',
    description: 'Transform any room into a relaxing spa-like environment. Hand-poured using clean soy wax, organic cotton wicks, and highly concentrated essential oils of sandalwood, vanilla, and warm amber.',
    features: ['100% Eco-Friendly Soy Wax', 'Clean Lead-Free Cotton Wick', 'Premium Sandalwood & Amber Blend', 'Up to 40 Hours Total Burn']
  },
  {
    id: 'prod-010',
    name: 'Insulated Stainless Steel Bottle',
    price: 29.99,
    category: 'Home & Living',
    rating: 4.7,
    reviews: 115,
    image: 'images/bottle.svg',
    description: 'Stay hydrated with a premium double-walled stainless steel flask. Keeps beverages ice-cold for 24 hours or steaming hot for 12 hours. Features an elegant natural wood lid inlay with a convenient carrier loop.',
    features: ['Double-Wall Vacuum Insulation', '304 Food-Grade Steel Inner', 'Keeps Cold 24h / Hot 12h', 'BPA-Free Leak-Proof Seal']
  },
  {
    id: 'prod-011',
    name: 'Minimalist LED Desk Lamp',
    price: 59.99,
    category: 'Home & Living',
    rating: 4.6,
    reviews: 89,
    image: 'images/lamp.svg',
    description: 'An architectural table lamp designed to prevent eye strain. Features stepless touch dimming controls, three distinct color temperature settings (warm, neutral, cool), and a beautiful natural solid oak base plate.',
    features: ['Stepless Smart Touch Dimming', '3 Color Temperature Modes', 'Eye-Care Diffused LED Screen', 'Natural Solid Oak Base Inlay']
  },
  {
    id: 'prod-012',
    name: 'Classic Leather Journal',
    price: 19.99,
    category: 'Books & Stationery',
    rating: 4.8,
    reviews: 204,
    image: 'images/notebook.svg',
    description: 'A beautiful notebook to archive your ideas, sketches, and notes. Encased in hand-stained oil-tanned leather, containing 240 pages of thick, acid-free cream paper designed to prevent ink bleeding.',
    features: ['Genuine Hand-Crafted Leather', '120gsm Acid-Free Cream Pages', 'Elastic Enclosure Wrap Band', 'Satin Page Marker Ribbon']
  }
];

// 2. Global State Variables
let cart = [];
let currentCategory = 'all';
let searchQuery = '';

// 3. Select DOM Elements
const DOM = {
  // Navigation
  navbar: document.getElementById('main-header'),
  navMenu: document.getElementById('nav-menu'),
  mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
  
  // Search Controls
  navSearchInput: document.getElementById('navbar-search'),
  mobileSearchInput: document.getElementById('mobile-search-input'),
  searchBtn: document.getElementById('search-btn'),
  
  // Filter Tabs
  filterContainer: document.getElementById('category-filters-container'),
  filterPills: document.querySelectorAll('.filter-pill'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  emptyResults: document.getElementById('empty-results-message'),
  
  // Catalog Grid
  productsGrid: document.getElementById('products-grid-container'),
  
  // Cart Flyout Sidebar Drawer
  cartToggleBtn: document.getElementById('cart-toggle-btn'),
  cartCloseBtn: document.getElementById('cart-close-btn'),
  cartDrawer: document.getElementById('cart-drawer'),
  cartOverlay: document.getElementById('cart-drawer-overlay'),
  cartItemsContainer: document.getElementById('cart-drawer-items-container'),
  cartBadgeCount: document.getElementById('cart-badge-count'),
  cartDrawerCount: document.getElementById('cart-drawer-count'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartTax: document.getElementById('cart-tax'),
  cartGrandTotal: document.getElementById('cart-grand-total'),
  checkoutBtn: document.getElementById('checkout-btn'),
  
  // Product Detail Modal
  productModal: document.getElementById('product-detail-modal'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  modalContentGrid: document.getElementById('modal-content-grid'),
  
  // Contact Form
  contactForm: document.getElementById('contact-form'),
  contactName: document.getElementById('contact-name'),
  contactEmail: document.getElementById('contact-email'),
  contactMessage: document.getElementById('contact-message'),
  submitBtn: document.getElementById('contact-submit-btn'),
  successContainer: document.getElementById('form-success-container'),
  successUserName: document.getElementById('success-user-name'),
  formResetBtn: document.getElementById('form-reset-btn'),
  
  // Toast
  toastContainer: document.getElementById('toast-container')
};

// ==========================================================================
// 4. Initialize Application
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Load persistency state
  loadCartFromLocalStorage();
  
  // Initial renders
  renderCatalog();
  updateCartUI();
  
  // Register Interactive Listeners
  setupEventListeners();
});

// Setup All Interactive DOM Listeners
function setupEventListeners() {
  // Sticky Nav Shadow Effect on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      DOM.navbar.classList.add('scrolled');
    } else {
      DOM.navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Nav Toggle
  DOM.mobileMenuToggle.addEventListener('click', () => {
    DOM.navMenu.classList.toggle('active');
    const icon = DOM.mobileMenuToggle.querySelector('i');
    if (DOM.navMenu.classList.contains('active')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  // Close Mobile Menu on link clicks
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      // Toggle active link class visually
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      // Close menu
      DOM.navMenu.classList.remove('active');
      DOM.mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
    });
  });

  // Category Pill Selection Handler
  if (DOM.filterContainer) {
    DOM.filterContainer.addEventListener('click', (e) => {
      const target = e.target.closest('.filter-pill');
      if (!target) return;
      
      DOM.filterPills.forEach(pill => pill.classList.remove('active'));
      target.classList.add('active');
      
      currentCategory = target.dataset.category;
      renderCatalog();
    });
  }

  // Real-time Dual Search Bars synchronization
  [DOM.navSearchInput, DOM.mobileSearchInput].forEach(input => {
    if (input) {
      input.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        // Sync both search inputs visually
        if (input === DOM.navSearchInput && DOM.mobileSearchInput) {
          DOM.mobileSearchInput.value = searchQuery;
        } else if (input === DOM.mobileSearchInput && DOM.navSearchInput) {
          DOM.navSearchInput.value = searchQuery;
        }
        renderCatalog();
      });
    }
  });

  // Reset Filters Empty State Button
  if (DOM.resetFiltersBtn) {
    DOM.resetFiltersBtn.addEventListener('click', resetFilters);
  }

  // Cart Drawer Sidebar Toggle Controls
  DOM.cartToggleBtn.addEventListener('click', openCartDrawer);
  DOM.cartCloseBtn.addEventListener('click', closeCartDrawer);
  DOM.cartOverlay.addEventListener('click', closeCartDrawer);

  // Product Modal Toggle Controls
  DOM.modalCloseBtn.addEventListener('click', closeProductModal);
  DOM.productModal.addEventListener('click', (e) => {
    if (e.target === DOM.productModal) {
      closeProductModal();
    }
  });

  // Keyboard accessibility for ESC close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCartDrawer();
    }
  });

  // Checkout Action Mock trigger
  if (DOM.checkoutBtn) {
    DOM.checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      
      showToast('Thank you! Proceeding to checkout payment...', 'info');
      // Clear cart
      cart = [];
      saveCartToLocalStorage();
      updateCartUI();
      closeCartDrawer();
    });
  }

  // Contact Form Submission & Validation
  if (DOM.contactForm) {
    DOM.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      validateContactForm();
    });
  }

  // Contact Success Screen Reset Button
  if (DOM.formResetBtn) {
    DOM.formResetBtn.addEventListener('click', resetContactForm);
  }
}

// ==========================================================================
// 5. Catalog Rendering & Filtering Logic
// ==========================================================================
function renderCatalog() {
  // Filter products by category & search query
  const filtered = PRODUCTS.filter(prod => {
    const matchesCategory = currentCategory === 'all' || prod.category === currentCategory;
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Clear grid
  DOM.productsGrid.innerHTML = '';

  // Show Empty Results if search has no match
  if (filtered.length === 0) {
    DOM.emptyResults.style.display = 'block';
    DOM.productsGrid.style.display = 'none';
    return;
  } else {
    DOM.emptyResults.style.display = 'none';
    DOM.productsGrid.style.display = 'grid';
  }

  // Build product cards
  filtered.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', prod.id);
    card.setAttribute('role', 'article');
    
    // Generate Stars Markup
    let starsHtml = '';
    const fullStars = Math.floor(prod.rating);
    const hasHalf = prod.rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        starsHtml += '<i class="fa-solid fa-star"></i>';
      } else if (i === fullStars + 1 && hasHalf) {
        starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
      } else {
        starsHtml += '<i class="fa-regular fa-star"></i>';
      }
    }

    card.innerHTML = `
      <div class="product-image-container">
        <span class="product-tag">${prod.category}</span>
        <img src="${prod.image}" alt="${prod.name}">
      </div>
      <div class="product-details">
        <span class="product-meta">ID: ${prod.id.toUpperCase()}</span>
        <h3 class="product-name">${prod.name}</h3>
        <div class="product-rating">
          <div class="rating-stars">${starsHtml}</div>
          <span class="rating-count">(${prod.reviews})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">$${prod.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" data-id="${prod.id}" aria-label="Add ${prod.name} to cart" title="Add to Cart">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    `;

    // Click handler for opening details (skips target of add to cart button)
    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-to-cart-btn')) {
        const btn = e.target.closest('.add-to-cart-btn');
        const prodId = btn.dataset.id;
        addToCart(prodId);
        e.stopPropagation(); // prevent opening modal
        return;
      }
      openProductDetails(prod.id);
    });

    DOM.productsGrid.appendChild(card);
  });
}

// Reset filter state to initial view
function resetFilters() {
  searchQuery = '';
  currentCategory = 'all';
  
  if (DOM.navSearchInput) DOM.navSearchInput.value = '';
  if (DOM.mobileSearchInput) DOM.mobileSearchInput.value = '';
  
  DOM.filterPills.forEach(pill => {
    pill.classList.remove('active');
    if (pill.dataset.category === 'all') {
      pill.classList.add('active');
    }
  });

  renderCatalog();
}

// ==========================================================================
// 6. Cart Drawer Operations (CRUD)
// ==========================================================================
function openCartDrawer() {
  DOM.cartDrawer.classList.add('active');
  DOM.cartOverlay.classList.add('active');
  DOM.cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // prevent bg scroll
}

function closeCartDrawer() {
  DOM.cartDrawer.classList.remove('active');
  DOM.cartOverlay.classList.remove('active');
  DOM.cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Add Item to Cart
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.product.id === productId);

  if (existing) {
    existing.quantity += 1;
    showToast(`Increased quantity for ${product.name}!`, 'success');
  } else {
    cart.push({ product, quantity: 1 });
    showToast(`${product.name} added to cart!`, 'success');
  }

  saveCartToLocalStorage();
  updateCartUI();
  
  // Subtle animation on the cart badge in navbar
  DOM.cartBadgeCount.classList.remove('animate-badge');
  void DOM.cartBadgeCount.offsetWidth; // trigger reflow
  DOM.cartBadgeCount.classList.add('animate-badge');
}

// Remove Item entirely from Cart
function removeFromCart(productId) {
  const item = cart.find(item => item.product.id === productId);
  if (!item) return;

  cart = cart.filter(item => item.product.id !== productId);
  showToast(`${item.product.name} removed from cart.`, 'remove');

  saveCartToLocalStorage();
  updateCartUI();
}

// Modify Quantity in Drawer
function changeQuantity(productId, amount) {
  const item = cart.find(item => item.product.id === productId);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCartToLocalStorage();
  updateCartUI();
}

// Update Cart Subtotal, Badge Numbers, and Draw Rows
function updateCartUI() {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  // Badge counters
  DOM.cartBadgeCount.textContent = totalItems;
  DOM.cartDrawerCount.textContent = totalItems;

  // Toggle checkout button state
  if (totalItems === 0) {
    DOM.checkoutBtn.disabled = true;
    DOM.checkoutBtn.style.opacity = '0.5';
    DOM.checkoutBtn.style.pointerEvents = 'none';
  } else {
    DOM.checkoutBtn.disabled = false;
    DOM.checkoutBtn.style.opacity = '1';
    DOM.checkoutBtn.style.pointerEvents = 'auto';
  }

  // Clear rows
  DOM.cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    // Show Empty Cart View
    DOM.cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>Your cart is empty</h4>
        <p>Browse our catalog to add items to your cart.</p>
        <a href="#products-section" class="btn btn-secondary" onclick="closeCartDrawer()">Start Shopping</a>
      </div>
    `;
    
    DOM.cartSubtotal.textContent = '$0.00';
    DOM.cartTax.textContent = '$0.00';
    DOM.cartGrandTotal.textContent = '$0.00';
    return;
  }

  // Populate Item Rows
  let subtotal = 0;
  cart.forEach(item => {
    const itemTotal = item.product.price * item.quantity;
    subtotal += itemTotal;

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-item-img">
        <img src="${item.product.image}" alt="${item.product.name}">
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.product.name}</h4>
        <span class="cart-item-price">$${item.product.price.toFixed(2)}</span>
        <div class="cart-item-actions">
          <div class="quantity-control">
            <button class="qty-btn dec-btn" data-id="${item.product.id}" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn inc-btn" data-id="${item.product.id}" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
          </div>
          <button class="cart-item-remove-btn" data-id="${item.product.id}" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </div>
    `;

    // Row Interactive handlers
    row.querySelector('.dec-btn').addEventListener('click', () => changeQuantity(item.product.id, -1));
    row.querySelector('.inc-btn').addEventListener('click', () => changeQuantity(item.product.id, 1));
    row.querySelector('.cart-item-remove-btn').addEventListener('click', () => removeFromCart(item.product.id));

    DOM.cartItemsContainer.appendChild(row);
  });

  // Calculate pricing mathematics
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + tax;

  DOM.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  DOM.cartTax.textContent = `$${tax.toFixed(2)}`;
  DOM.cartGrandTotal.textContent = `$${grandTotal.toFixed(2)}`;
}

// Local Storage Helper Persistence
function saveCartToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
  const saved = localStorage.getItem('cart');
  if (saved) {
    try {
      cart = JSON.parse(saved);
    } catch (err) {
      console.error("Failed to parse LocalStorage Cart items: ", err);
      cart = [];
    }
  }
}

// ==========================================================================
// 7. Product Detail Modal Injection
// ==========================================================================
function openProductDetails(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  // Generate rating stars
  let starsHtml = '';
  const fullStars = Math.floor(prod.rating);
  const hasHalf = prod.rating % 1 !== 0;
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      starsHtml += '<i class="fa-solid fa-star"></i>';
    } else if (i === fullStars + 1 && hasHalf) {
      starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      starsHtml += '<i class="fa-regular fa-star"></i>';
    }
  }

  // Generate specs features bullet items
  let featuresHtml = '';
  prod.features.forEach(feat => {
    featuresHtml += `<li><i class="fa-solid fa-circle-check"></i> <span>${feat}</span></li>`;
  });

  DOM.modalContentGrid.innerHTML = `
    <!-- Left Column: Large Image representation -->
    <div class="modal-image-panel">
      <img src="${prod.image}" alt="${prod.name}">
    </div>
    
    <!-- Right Column: Meta details, description and CTAs -->
    <div class="modal-info-panel">
      <span class="modal-category">${prod.category}</span>
      <h3 class="modal-title">${prod.name}</h3>
      
      <div class="modal-rating">
        <div class="rating-stars">${starsHtml}</div>
        <span class="rating-count">(${prod.reviews} customer reviews)</span>
      </div>

      <div class="modal-price">$${prod.price.toFixed(2)}</div>
      
      <p class="modal-description">${prod.description}</p>
      
      <div class="modal-features">
        <h5>Product Highlights</h5>
        <ul>
          ${featuresHtml}
        </ul>
      </div>

      <div class="modal-actions">
        <button class="btn btn-primary" id="modal-add-to-cart-btn" data-id="${prod.id}">
          <i class="fa-solid fa-cart-plus"></i>
          <span>Add To Shopping Cart</span>
        </button>
      </div>
    </div>
  `;

  // Attach button event inside modal
  document.getElementById('modal-add-to-cart-btn').addEventListener('click', (e) => {
    addToCart(prod.id);
    closeProductModal();
  });

  // Display modal
  DOM.productModal.style.display = 'flex';
  // Force browser layout repaint to enable transitions smoothly
  void DOM.productModal.offsetWidth;
  DOM.productModal.classList.add('active');
  document.body.style.overflow = 'hidden'; // stop background scrolling
}

function closeProductModal() {
  DOM.productModal.classList.remove('active');
  setTimeout(() => {
    DOM.productModal.style.display = 'none';
    // Only enable scrolling if cart drawer is not currently open
    if (!DOM.cartDrawer.classList.contains('active')) {
      document.body.style.overflow = '';
    }
  }, 300); // match transition speed in css
}

// ==========================================================================
// 8. Contact Form Validation Logic
// ==========================================================================
function validateContactForm() {
  let hasErrors = false;

  const nameVal = DOM.contactName.value.trim();
  const emailVal = DOM.contactEmail.value.trim();
  const msgVal = DOM.contactMessage.value.trim();

  // Name Validation (At least 3 characters)
  if (nameVal.length < 3) {
    setFormGroupError(DOM.contactName, true);
    hasErrors = true;
  } else {
    setFormGroupError(DOM.contactName, false);
  }

  // Email Validation (Regex)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    setFormGroupError(DOM.contactEmail, true);
    hasErrors = true;
  } else {
    setFormGroupError(DOM.contactEmail, false);
  }

  // Message Validation (At least 10 characters)
  if (msgVal.length < 10) {
    setFormGroupError(DOM.contactMessage, true);
    hasErrors = true;
  } else {
    setFormGroupError(DOM.contactMessage, false);
  }

  // If no validation errors, submit
  if (!hasErrors) {
    submitContactForm(nameVal);
  }
}

// Utility to toggle field validation visual states
function setFormGroupError(element, isError) {
  const formGroup = element.closest('.form-group');
  if (isError) {
    formGroup.classList.add('has-error');
  } else {
    formGroup.classList.remove('has-error');
  }
}

// Mock Submission API
function submitContactForm(userName) {
  // Disable button to prevent spam double clicking
  DOM.submitBtn.disabled = true;
  DOM.submitBtn.style.opacity = '0.7';
  DOM.submitBtn.querySelector('span').textContent = 'Sending Message...';

  // Mock server response lag
  setTimeout(() => {
    // Hide Form
    DOM.contactForm.style.display = 'none';
    
    // Fill user name inside thank-you panel
    DOM.successUserName.textContent = userName;
    
    // Show Success screen
    DOM.successContainer.style.display = 'block';
  }, 1200);
}

// Reset form elements back to blank inputs
function resetContactForm() {
  // Clear fields
  DOM.contactForm.reset();
  
  // Clear validation classes
  setFormGroupError(DOM.contactName, false);
  setFormGroupError(DOM.contactEmail, false);
  setFormGroupError(DOM.contactMessage, false);

  // Restore Submit button state
  DOM.submitBtn.disabled = false;
  DOM.submitBtn.style.opacity = '1';
  DOM.submitBtn.querySelector('span').textContent = 'Send Message';

  // Toggle panels
  DOM.successContainer.style.display = 'none';
  DOM.contactForm.style.display = 'block';
}

// ==========================================================================
// 9. Toast Toast Notification System
// ==========================================================================
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'remove' ? 'remove-toast' : ''} ${type === 'info' ? 'info-toast' : ''}`;
  
  let iconHtml = '<i class="fa-solid fa-circle-check"></i>';
  if (type === 'remove') {
    iconHtml = '<i class="fa-solid fa-trash-can"></i>';
  } else if (type === 'info') {
    iconHtml = '<i class="fa-solid fa-circle-info"></i>';
  }

  toast.innerHTML = `
    ${iconHtml}
    <span>${message}</span>
  `;

  DOM.toastContainer.appendChild(toast);

  // Animate slide-out and remove toast after 3 seconds
  setTimeout(() => {
    toast.style.transform = 'translateY(10px)';
    toast.style.opacity = '0';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2800);
}
