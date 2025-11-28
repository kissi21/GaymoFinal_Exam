import React, { useState } from 'react';
import AddProduct from './components/AddProduct';
import ProductDetail from './pages/ProductDetail';
import Cart from './components/Cart';
import Notification from './components/Notification';
import Badge from './components/Badge';
import { getUniqueCategories, filterProductsByCategory, calculateTotal } from './utils/calculations';

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 79.99,
    quantity: 15,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    specification: 'Bluetooth 5.0\nBattery: 30 hours\nNoise Cancellation: Active\nWeight: 250g',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Laptop Backpack',
    category: 'Accessories',
    price: 45.99,
    quantity: 3,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=400&fit=crop',
    description: 'Durable laptop backpack with multiple compartments and USB charging port.',
    specification: 'Capacity: 30L\nMaterial: Polyester\nLaptop Fit: Up to 17"\nWater Resistant: Yes',
    rating: 4.2,
  },
  {
    id: 3,
    name: 'USB-C Cable',
    category: 'Accessories',
    price: 12.99,
    quantity: 50,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=400&fit=crop',
    description: 'Fast charging and data transfer USB-C cable with reinforced connectors.',
    specification: 'Length: 2 meters\nSupport: 100W charging\nTransfer Speed: 5Gbps\nDurable Design',
    rating: 4.8,
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 129.99,
    quantity: 8,
    image: 'https://images.pexels.com/photos/8566486/pexels-photo-8566486.jpeg?w=500&h=400&fit=crop',
    description: 'RGB mechanical keyboard with custom switches for gaming and typing.',
    specification: 'Switches: Custom Mechanical\nRGB: Per-key\nLayout: Full Size\nBacklighting: RGB',
    rating: 4.7,
  },
  {
    id: 5,
    name: '4K Monitor',
    category: 'Electronics',
    price: 349.99,
    quantity: 2,
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?w=500&h=400&fit=crop',
    description: '27-inch 4K monitor with HDR support and curved design for immersive viewing.',
    specification: 'Resolution: 4K (3840x2160)\nSize: 27 inches\nRefresh Rate: 60Hz\nPanel: VA',
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Phone Stand',
    category: 'Accessories',
    price: 15.99,
    quantity: 25,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?w=500&h=400&fit=crop',
    description: 'Adjustable phone stand compatible with all smartphones and tablets.',
    specification: 'Material: Aluminum Alloy\nAdjustable: Yes\nPortable: Yes\nMax Load: 1kg',
    rating: 4.4,
  },
];

export default function App() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [cartItems, setCartItems] = useState([]);
  const [currentView, setCurrentView] = useState('products');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [notification, setNotification] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? { ...product, quantity: newQuantity }
          : product
      )
    );
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      let newCartItems;
      if (existingItem) {
        newCartItems = prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      } else {
        newCartItems = [...prev, { ...product }];
      }
      setNotification(`Added to cart! 🛒 Items in cart: ${newCartItems.length}`);
      setShowNotification(true);
      return newCartItems;
    });
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
    setNotification(`Product added successfully! ✓`);
    setShowNotification(true);
    setCurrentView('products');
  };

  const handleViewDetails = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('details');
  };

  const handleBackToProducts = () => {
    setCurrentView('products');
    setSelectedProductId(null);
  };

  const handleCancelAddProduct = () => {
    setCurrentView('products');
  };

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const selectedProduct = products.find((p) => p.id === selectedProductId);
  const categories = getUniqueCategories(products);
  const filteredProducts = filterProductsByCategory(products, selectedCategories);
  const displayProducts = currentView === 'products' ? filteredProducts : [];

  const totalProducts = products.length;
  const displayTotalProducts = selectedCategories.length > 0 ? filteredProducts.length : totalProducts;
  const inventoryValue = calculateTotal(products);
  const cartTotal = calculateTotal(cartItems);

  return (
    <div>
      <Notification 
        message={notification} 
        isVisible={showNotification} 
        onClose={() => setShowNotification(false)}
      />
      <header>
        <div className="header-top">
          <h1>Product Management</h1>
          <div className="header-controls">
            <button 
              className="add-product-btn-header"
              onClick={() => setCurrentView('add')}
            >
              + Add Product
            </button>
            <button 
              className="cart-icon-btn"
              onClick={() => setCurrentView('cart')}
              title="Shopping Cart"
              style={{ position: 'relative' }}
            >
              🛒
              <Badge count={cartItems.length} />
            </button>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-label">Total Products</span>
            <span className="stat-value">{displayTotalProducts}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Inventory Value</span>
            <span className="stat-value">${inventoryValue.toFixed(2)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Cart Total</span>
            <span className="stat-value">${cartTotal.toFixed(2)}</span>
          </div>
        </div>
        <div className="header-bottom">
          <div></div>
          <div>
            <label style={{ marginRight: '10px', fontSize: '13px', color: '#666' }}>
              Category:
            </label>
            <select 
              className="category-dropdown"
              value={selectedCategories.length === 0 ? 'All' : selectedCategories[0]}
              onChange={(e) => {
                if (e.target.value === 'All') {
                  setSelectedCategories([]);
                } else {
                  setSelectedCategories([e.target.value]);
                }
              }}
              style={{ display: currentView === 'products' ? 'inline-block' : 'none' }}
            >
              <option value="All">All</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <div className="container">
        {currentView === 'products' && (
          <div className="main-content">
            {displayProducts.length === 0 && selectedCategories.length > 0 ? (
              <div className="empty-message">
                No products found in selected categories.
              </div>
            ) : (
              <div className="products-container">
                {displayProducts.map((product) => (
                  <div key={product.id} className="product-card">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-info">
                      <div className="product-name">{product.name}</div>
                      <span className="product-category">{product.category}</span>
                      <div className="product-price">
                        ${product.price.toFixed(2)}
                      </div>
                      <div className="product-quantity">
                        <span>Quantity:</span>
                        <div className="quantity-controls">
                          <button
                            onClick={() =>
                              handleQuantityChange(product.id, product.quantity - 1)
                            }
                            disabled={product.quantity <= 1}
                          >
                            −
                          </button>
                          <div className="quantity-display">
                            {product.quantity}
                          </div>
                          <button
                            onClick={() =>
                              handleQuantityChange(product.id, product.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="stock-status">
                        {product.quantity < 5 ? (
                          <span className="stock-low">⚠ Low Stock!</span>
                        ) : (
                          <span className="stock-good">✓ In Stock</span>
                        )}
                      </div>
                      <div className="product-subtotal">
                        Subtotal: ${(product.price * product.quantity).toFixed(2)}
                      </div>
                      <div className="product-actions">
                        <button
                          className="view-details-btn"
                          onClick={() => handleViewDetails(product.id)}
                        >
                          View Details
                        </button>
                        <button
                          className="add-to-cart-btn"
                          onClick={() => handleAddToCart(product)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentView === 'details' && (
          <ProductDetail
            product={selectedProduct}
            onQuantityChange={handleQuantityChange}
            onAddToCart={handleAddToCart}
            onBack={handleBackToProducts}
          />
        )}

        {currentView === 'add' && (
          <AddProduct
            onProductAdd={handleAddProduct}
            onCancel={handleCancelAddProduct}
          />
        )}

        {currentView === 'cart' && (
          <div className="cart-main">
            <Cart cartItems={cartItems} onBackToProducts={handleBackToProducts} />
            {cartItems.length > 0 && (
              <div className="products-container">
                {cartItems.map((item) => (
                  <div key={item.id} className="product-card">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="product-image"
                    />
                    <div className="product-info">
                      <div className="product-name">{item.name}</div>
                      <span className="product-category">{item.category}</span>
                      <div className="product-price">
                        ${item.price.toFixed(2)}
                      </div>
                      <div className="product-quantity">
                        <span>Qty: {item.quantity}</span>
                      </div>
                      <div className="product-subtotal">
                        Subtotal: ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
