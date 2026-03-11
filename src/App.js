import React, { useState, useCallback, useEffect } from "react";
import "./App.css";

/* ===== PRODUCT DATA ===== */
const products = [
  { id: 1,  category: "GPU",         name: "NVIDIA RTX 4090",         specs: "24GB GDDR6X • 16384 Cores",  price: 1599, rating: 4.9, reviews: 842,  image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&h=400&fit=crop" },
  { id: 2,  category: "GPU",         name: "NVIDIA RTX 4070 Ti",      specs: "12GB GDDR6X • 7680 Cores",   price: 799,  rating: 4.7, reviews: 1205, image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=400&fit=crop" },
  { id: 3,  category: "GPU",         name: "AMD RX 7900 XTX",         specs: "24GB GDDR6 • 6144 Cores",    price: 949,  rating: 4.6, reviews: 567,  image: "https://images.unsplash.com/photo-1625225233840-695456021cde?w=600&h=400&fit=crop" },
  { id: 4,  category: "CPU",         name: "Intel Core i9-14900K",    specs: "24 Cores • 6.0GHz Boost",    price: 589,  rating: 4.8, reviews: 1843, image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=600&h=400&fit=crop" },
  { id: 5,  category: "CPU",         name: "AMD Ryzen 9 7950X",       specs: "16 Cores • 5.7GHz Boost",    price: 699,  rating: 4.8, reviews: 2103, image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&h=400&fit=crop" },
  { id: 6,  category: "CPU",         name: "Intel Core i7-14700K",    specs: "20 Cores • 5.6GHz Boost",    price: 409,  rating: 4.7, reviews: 956,  image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop" },
  { id: 7,  category: "RAM",         name: "Corsair 32GB DDR5-6000",  specs: "2x16GB • CL30 • RGB",        price: 179,  rating: 4.6, reviews: 3421, image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&h=400&fit=crop" },
  { id: 8,  category: "RAM",         name: "G.Skill 64GB DDR5-6400",  specs: "2x32GB • CL32 • RGB",        price: 329,  rating: 4.5, reviews: 782,  image: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=600&h=400&fit=crop" },
  { id: 9,  category: "SSD",         name: "Samsung 990 Pro 2TB",     specs: "NVMe • 7450MB/s Read",       price: 249,  rating: 4.9, reviews: 5210, image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=600&h=400&fit=crop" },
  { id: 10, category: "SSD",         name: "WD Black SN850X 1TB",     specs: "NVMe • 7300MB/s Read",       price: 149,  rating: 4.7, reviews: 2876, image: "https://images.unsplash.com/photo-1597138804456-e7dca7f59d54?w=600&h=400&fit=crop" },
  { id: 11, category: "Motherboard", name: "ASUS ROG Maximus Z790",   specs: "LGA 1700 • DDR5 • WiFi 6E", price: 629,  rating: 4.8, reviews: 412,  image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop" },
  { id: 12, category: "Motherboard", name: "MSI MEG X670E ACE",       specs: "AM5 • DDR5 • WiFi 6E",      price: 499,  rating: 4.6, reviews: 318,  image: "https://images.unsplash.com/photo-1555680206-9bc5064689db?w=600&h=400&fit=crop" },
  { id: 13, category: "PSU",         name: "Corsair HX1500i",         specs: "1500W • 80+ Platinum",       price: 399,  rating: 4.9, reviews: 673,  image: "https://images.unsplash.com/photo-1600348712270-5af9e3590f66?w=600&h=400&fit=crop" },
  { id: 14, category: "PSU",         name: "Seasonic Prime TX-1000",   specs: "1000W • 80+ Titanium",      price: 319,  rating: 4.8, reviews: 1052, image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600&h=400&fit=crop" },
];

const deals = [
  { id: 101, name: "RTX 4080 SUPER",    specs: "16GB GDDR6X",         originalPrice: 1199, salePrice: 949,  save: 21, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=200&h=200&fit=crop" },
  { id: 102, name: "Ryzen 7 7800X3D",   specs: "8 Cores · V-Cache",  originalPrice: 449,  salePrice: 349,  save: 22, image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=200&h=200&fit=crop" },
  { id: 103, name: "Samsung 990 Pro 4TB",specs: "NVMe Gen4",          originalPrice: 449,  salePrice: 339,  save: 24, image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=200&h=200&fit=crop" },
];

const categories = ["All", "GPU", "CPU", "RAM", "SSD", "Motherboard", "PSU"];

/* ===== STAR RATING COMPONENT ===== */
function Stars({ rating, reviews }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className="product-rating">
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: i < full || (i === full && half) ? "#fbbf24" : "#334155" }}>★</span>
      ))}
      <span>({reviews.toLocaleString()})</span>
    </div>
  );
}

/* ===== APP ===== */
export default function App() {
  const [activeTab, setActiveTab] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  /* Lock body scroll when cart is open */
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen]);

  /* Toast system */
  const showToast = useCallback((message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, hiding: true } : t)));
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 300);
    }, 2500);
  }, []);

  /* Cart actions */
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) return prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to cart!`);
  }, [showToast]);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) => prev.map((item) => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  /* Filter products */
  const filtered = products.filter((p) => {
    const matchCategory = activeTab === "All" || p.category === activeTab;
    const matchSearch = searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      {/* ===== HEADER ===== */}
      <header className="header" id="header">
        <div className="header-logo">
          <div className="logo-icon">⚡</div>
          <span>PC<span className="logo-text-accent">PART</span>SHOP</span>
        </div>

        <nav className="header-nav">
          <a href="#products">Products</a>
          <a href="#deals">Deals</a>
          <a href="#footer">About</a>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="search-input"
            />
          </div>
          <button className="cart-btn" onClick={() => setCartOpen(true)} id="cart-button">
            🛒
            {totalItems > 0 && <span className="cart-badge" key={totalItems}>{totalItems}</span>}
          </button>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🚀 New Arrivals — Spring 2026</div>
          <h1>
            Build Your<br />
            <span className="gradient-text">Dream PC</span>
          </h1>
          <p>
            Premium GPUs, CPUs, RAM, SSDs, Motherboards and Power Supplies.
            Everything you need to build the ultimate rig, at the best prices.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={scrollToProducts}>
              Shop Now →
            </button>
            <button className="btn-secondary">
              View Deals 🔥
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&h=600&fit=crop"
            alt="Gaming PC Setup"
          />
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-number">10K+</div>
          <div className="stat-label">Products</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">50K+</div>
          <div className="stat-label">Customers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">4.9★</div>
          <div className="stat-label">Rating</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Support</div>
        </div>
      </div>

      {/* ===== PRODUCTS ===== */}
      <section className="section" id="products">
        <div className="section-header">
          <div>
            <h2 className="section-title">All Products</h2>
            <p className="section-subtitle">Browse our premium selection of PC components</p>
          </div>
          <div className="tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`tab ${activeTab === cat ? "active" : ""}`}
                onClick={() => setActiveTab(cat)}
                id={`tab-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filtered.map((product) => (
            <div className="product-card" key={product.id} id={`product-${product.id}`}>
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} />
                <span className="product-category-badge">{product.category}</span>
              </div>
              <div className="product-info">
                <div className="product-name">{product.name}</div>
                <div className="product-specs">{product.specs}</div>
                <Stars rating={product.rating} reviews={product.reviews} />
                <div className="product-bottom">
                  <div className="product-price">${product.price}</div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                    id={`add-btn-${product.id}`}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== DEALS ===== */}
      <section className="section deals-section" id="deals">
        <div className="section-header">
          <div>
            <h2 className="section-title">🔥 Hot Deals</h2>
            <p className="section-subtitle">Limited time offers — don't miss out!</p>
          </div>
        </div>
        <div className="deals-grid">
          {deals.map((deal) => (
            <div className="deal-card" key={deal.id} id={`deal-${deal.id}`}>
              <img className="deal-image" src={deal.image} alt={deal.name} />
              <div className="deal-info">
                <div className="deal-name">{deal.name}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: 8 }}>{deal.specs}</div>
                <div className="deal-prices">
                  <span className="deal-sale-price">${deal.salePrice}</span>
                  <span className="deal-original-price">${deal.originalPrice}</span>
                  <span className="deal-save">-{deal.save}%</span>
                </div>
                <button
                  className="deal-add-btn"
                  onClick={() => addToCart({ id: deal.id, name: deal.name, price: deal.salePrice, image: deal.image })}
                  id={`deal-add-${deal.id}`}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES BAR ===== */}
      <div className="features-bar">
        <div className="feature-item">
          <span className="feature-icon">🚚</span>
          <div className="feature-text">
            <h4>Free Shipping</h4>
            <p>On orders over $99</p>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">🔒</span>
          <div className="feature-text">
            <h4>Secure Payment</h4>
            <p>256-bit SSL encryption</p>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">↩️</span>
          <div className="feature-text">
            <h4>30-Day Returns</h4>
            <p>Hassle-free returns</p>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">💬</span>
          <div className="feature-text">
            <h4>24/7 Support</h4>
            <p>Expert tech support</p>
          </div>
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <h3>PC<span className="accent">PART</span>SHOP</h3>
            <p>Your one-stop destination for premium PC components. We've been helping gamers and creators build their dream machines since 2020.</p>
            <div className="footer-socials">
              <button className="social-btn">𝕏</button>
              <button className="social-btn">📘</button>
              <button className="social-btn">📸</button>
              <button className="social-btn">▶️</button>
            </div>
          </div>

          <div className="footer-column">
            <h4>Shop</h4>
            <ul>
              <li><a href="#products">Graphics Cards</a></li>
              <li><a href="#products">Processors</a></li>
              <li><a href="#products">Memory</a></li>
              <li><a href="#products">Storage</a></li>
              <li><a href="#products">Motherboards</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li><a href="#footer">Contact Us</a></li>
              <li><a href="#footer">FAQ</a></li>
              <li><a href="#footer">Shipping Info</a></li>
              <li><a href="#footer">Returns</a></li>
              <li><a href="#footer">Warranty</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Newsletter</h4>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 12 }}>Get the latest deals and updates.</p>
            <div className="newsletter-input">
              <input type="email" placeholder="Enter email" id="newsletter-email" />
              <button>Join</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PC Part Shop. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="#footer">Privacy</a>
            <a href="#footer">Terms</a>
            <a href="#footer">Cookies</a>
          </div>
        </div>
      </footer>

      {/* ===== CART DRAWER ===== */}
      <div className={`cart-overlay ${cartOpen ? "open" : ""}`} onClick={() => setCartOpen(false)} />
      <div className={`cart-drawer ${cartOpen ? "open" : ""}`} id="cart-drawer">
        <div className="cart-drawer-header">
          <h2>
            🛒 Your Cart
            <span className="cart-count-label">{totalItems} items</span>
          </h2>
          <button className="cart-close-btn" onClick={() => setCartOpen(false)} id="cart-close">✕</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 && (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p>Your cart is empty</p>
              <button className="btn-secondary" onClick={() => setCartOpen(false)} style={{ marginTop: 8 }}>
                Continue Shopping
              </button>
            </div>
          )}

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">${(item.price * item.qty).toLocaleString()}</div>
              </div>
              <div className="cart-item-controls">
                <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                <span className="cart-item-qty">{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
              <button className="cart-item-remove" onClick={() => removeFromCart(item.id)} title="Remove">🗑</button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString()}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span style={{ color: "#4ade80" }}>{subtotal >= 99 ? "Free" : "$9.99"}</span>
            </div>
            <div className="cart-total-row">
              <span>Total</span>
              <span className="total-price">${(subtotal < 99 ? subtotal + 9.99 : subtotal).toLocaleString()}</span>
            </div>
            <button className="checkout-btn" id="checkout-btn">
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>

      {/* ===== TOASTS ===== */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div className={`toast ${toast.hiding ? "hiding" : ""}`} key={toast.id}>
            <span className="toast-icon">✓</span>
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}