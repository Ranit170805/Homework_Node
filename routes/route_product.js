/**
 * Product Routes
 * Handles all product-related API endpoints
 */
const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// Define routes
router.get('/', getProducts);                    // Get all products
router.get('/:id', getProductById);              // Get product by ID
router.post('/', createProduct);                 // Create new product
router.put('/:id', updateProduct);               // Update product
router.delete('/:id', deleteProduct);            // Delete product

module.exports = router;
