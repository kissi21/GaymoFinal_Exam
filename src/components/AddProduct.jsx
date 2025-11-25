import React, { useState } from 'react';

export default function AddProduct({ onProductAdd, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    image: '',
    description: '',
    specification: '',
    rating: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.price || formData.price <= 0)
      newErrors.price = 'Price must be greater than 0';
    if (!formData.quantity || formData.quantity < 1)
      newErrors.quantity = 'Quantity must be at least 1';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    if (!formData.description.trim())
      newErrors.description = 'Description is required';
    if (!formData.specification.trim())
      newErrors.specification = 'Specification is required';
    if (!formData.rating || formData.rating < 0 || formData.rating > 5)
      newErrors.rating = 'Rating must be between 0 and 5';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity),
      image: formData.image,
      description: formData.description,
      specification: formData.specification,
      rating: parseFloat(formData.rating),
    };

    onProductAdd(newProduct);

    setFormData({
      name: '',
      category: '',
      price: '',
      quantity: '',
      image: '',
      description: '',
      specification: '',
      rating: '',
    });
    setErrors({});
    setSuccessMessage('Product added successfully!');

    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  return (
    <div className="add-product-container">
      <div className="add-product-header">
        <h2>Add New Product</h2>
        <button className="back-btn" onClick={onCancel}>← Back to Products</button>
      </div>
      <div className="add-product-form">

      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Product Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
          />
          {errors.name && <div className="error-message">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <input
            type="text"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g., Electronics, Clothing"
          />
          {errors.category && (
            <div className="error-message">{errors.category}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($) *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
          {errors.price && <div className="error-message">{errors.price}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity *</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="0"
            min="1"
          />
          {errors.quantity && (
            <div className="error-message">{errors.quantity}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="image">Feature Image URL *</label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && <div className="error-message">{errors.image}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
          ></textarea>
          {errors.description && (
            <div className="error-message">{errors.description}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="specification">Specification *</label>
          <textarea
            id="specification"
            name="specification"
            value={formData.specification}
            onChange={handleChange}
            placeholder="Enter product specifications"
          ></textarea>
          {errors.specification && (
            <div className="error-message">{errors.specification}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating (0-5) *</label>
          <input
            type="number"
            id="rating"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            placeholder="4.5"
            step="0.1"
            min="0"
            max="5"
          />
          {errors.rating && (
            <div className="error-message">{errors.rating}</div>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="form-submit">
            Add Product
          </button>
          <button
            type="button"
            className="form-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
      </div>
    </div>
  );
}
