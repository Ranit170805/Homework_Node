/**
 * Express Application Configuration
 * Setup middleware and routes
 */
require('dotenv').config();
const express = require('express');
const productRoutes = require('./routes/route_product');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.send('Product API is running');
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

module.exports = app;
