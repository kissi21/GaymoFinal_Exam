import ProductCard from './ProductCard';
import { getUniqueCategories, filterProductsByCategory } from '../utils/calculations';

export default function ProductList({
  products,
  onQuantityChange,
  onAddToCart,
  onViewDetails,
}) {
  const [selectedCategories, setSelectedCategories] = React.useState([]);
  const categories = getUniqueCategories(products);
  const filteredProducts = filterProductsByCategory(products, selectedCategories);

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <>
      <div className="filters">
        <h3>Filter by Category</h3>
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

      <div className="products-section">
        <div className="section-header">
          <h2>
            Products {selectedCategories.length > 0 && `(${filteredProducts.length})`}
          </h2>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-message">
            {selectedCategories.length > 0
              ? 'No products found in selected categories.'
              : 'No products available.'}
          </div>
        ) : (
          <div className="products-container">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuantityChange={onQuantityChange}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

import React from 'react';
