# Final_Exam - Product Management App

## Overview
A fully functional React-based Product Management App built with Vite that helps users manage products, view details, add new items, and track cart totals. This is the final exam project submission.

## Current State
✅ Complete implementation with all project requirements met

## Project Features

### 1. Display Product List (35 points) ✅
- **6 default products** displayed with all required fields:
  - Feature Image
  - Product Name
  - Price
  - Quantity (with +/- controls)
  - Subtotal (automatically calculated)
- **Category filtering** with checkbox filters
- **Table/Card layout** using CSS Grid for responsive design
- **Dedicated product pages** for detailed viewing
- **Add to Cart button** and quantity controls with conditional rendering
- **Low stock warning** (shows when quantity < 5)

### 2. Add New Product (25 points) ✅
- **Complete form** with all required input fields:
  - Feature Image URL
  - Product Name
  - Product Category
  - Description (textarea)
  - Specification (textarea)
  - Rating (0-5)
  - Price
  - Quantity
- **Dynamic product addition** to the product list
- **Full validation** - all fields must be filled before submission
- **Success message** after adding product

### 3. Compute Totals (25 points) ✅
- **Subtotal calculation**: price × quantity for each product
- **Overall total**: sum of all product subtotals
- **Real-time updates** whenever quantities change or products are added
- **Cart summary** displaying total value

### 4. Design and Functionality (15 points) ✅
- **Clean, organized layout** with professional styling
- **Proper indentation and consistent naming** throughout codebase
- **Conditional formatting**: Low stock highlighting in red when quantity < 5
- **Responsive design** that works on mobile and desktop

## Technical Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router (ready for expansion)
- **Styling**: Pure CSS with responsive design
- **State Management**: React Hooks (useState)

## Project Structure
```
src/
├── components/
│   ├── ProductCard.jsx      - Individual product display
│   ├── ProductList.jsx      - Products with category filters
│   ├── AddProduct.jsx       - Form to add new products
│   └── Cart.jsx            - Shopping cart summary
├── pages/
│   └── ProductDetail.jsx    - Detailed product view
├── utils/
│   └── calculations.js      - Utility functions for calculations
├── App.jsx                 - Main application component
├── index.css              - All styling
└── main.jsx               - React entry point
```

## Key Functions in utils/calculations.js
- `calculateSubtotal(price, quantity)` - Computes price × quantity
- `calculateTotal(products)` - Sums all product subtotals
- `isLowStock(quantity)` - Checks if quantity < 5
- `filterProductsByCategory(products, selectedCategories)` - Filters products
- `getUniqueCategories(products)` - Extracts unique category names

## App Features
1. **Navigation** - Easy switching between Products, Add Product, and Cart views
2. **Product List** - Browse all products with filtering
3. **Category Filter** - Select multiple categories to view specific products
4. **Product Details** - Click any product to see full specifications and description
5. **Add to Cart** - Add products with current quantity to shopping cart
6. **Cart View** - See all cart items and total value
7. **Responsive Design** - Works on all screen sizes

## Default Products (6 items)
1. Wireless Headphones - Electronics - $79.99
2. Laptop Backpack - Accessories - $45.99
3. USB-C Cable - Accessories - $12.99
4. Mechanical Keyboard - Electronics - $129.99
5. 4K Monitor - Electronics - $349.99 (Low stock)
6. Phone Stand - Accessories - $15.99

## Running the App
```bash
npm run dev
```
App runs on http://0.0.0.0:5000

## Workflow Status
- Workflow: "Product Management App Dev Server"
- Command: `npm run dev`
- Port: 5000
- Status: Running ✅
