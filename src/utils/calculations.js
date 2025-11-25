export const calculateSubtotal = (price, quantity) => {
  return parseFloat((price * quantity).toFixed(2));
};

export const calculateTotal = (products) => {
  return parseFloat(
    products
      .reduce((total, product) => {
        return total + calculateSubtotal(product.price, product.quantity);
      }, 0)
      .toFixed(2)
  );
};

export const isLowStock = (quantity) => {
  return quantity < 5;
};

export const filterProductsByCategory = (products, selectedCategories) => {
  if (selectedCategories.length === 0) {
    return products;
  }
  return products.filter((product) =>
    selectedCategories.includes(product.category)
  );
};

export const getUniqueCategories = (products) => {
  return [...new Set(products.map((product) => product.category))];
};
