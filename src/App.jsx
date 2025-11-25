import React, { useState } from 'react';
import AddProduct from './components/AddProduct';
import ProductDetail from './pages/ProductDetail';
import Cart from './components/Cart';
import { getUniqueCategories, filterProductsByCategory } from './utils/calculations';

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 79.99,
    quantity: 15,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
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
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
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
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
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
    image: 'https://images.unsplash.com/photo-1587829191301-64c50dbb0a50?w=500',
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
    image: 'https://images.unsplash.com/photo-1592286927505-1def25e8c681?w=500',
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
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c3fb86137?w=500',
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
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      }
      return [...prev, { ...product }];
    });
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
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

  return (
    <div>
      <header>
        <h1>Product Management App</h1>
        <div className="header-icon">🛍️</div>
        <nav>
          <button
            onClick={() => setCurrentView('products')}
            style={{
              backgroundColor: currentView === 'products' ? '#2980b9' : '#3498db',
            }}
          >
            Products
          </button>
          <button
            onClick={() => setCurrentView('add')}
            style={{
              backgroundColor: currentView === 'add' ? '#229954' : '#27ae60',
            }}
          >
            Add Product
          </button>
          <button
            onClick={() => setCurrentView('cart')}
            style={{
              backgroundColor: currentView === 'cart' ? '#d68910' : '#e67e22',
            }}
          >
            🛒 Cart ({cartItems.length})
          </button>
        </nav>
      </header>
      <div className="separator"></div>

      {currentView === 'products' && (
        <>
          <div className="filter-section">
            <div className="filters">
              <h3>Filter by Category</h3>
            </div>
            <div className="filter-group">
              {categories.map((category) => (
                <label key={category}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => handleCategoryToggle(category)}
                  />
                  {category}
                </label>
              ))}
            </div>
          </div>
          <div className="separator"></div>
        </>
      )}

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
          <div>
            <h2>Shopping Cart</h2>
            {cartItems.length > 0 ? (
              <div>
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
                <Cart cartItems={cartItems} />
              </div>
            ) : (
              <div className="empty-message">Your cart is empty</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
