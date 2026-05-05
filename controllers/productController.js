// In-memory products database (in production, use a real database)
const products = [
  { id: 1, name: 'Bag', price: 9.99 },
  { id: 2, name: 'Shirt', price: 10.99 },
  { id: 3, name: 'Phone', price: 199.99 },
  { id: 4, name: 'Laptop', price: 999.99 },
  { id: 5, name: 'Headphones', price: 49.99 },
  { id: 6, name: 'Watch', price: 10.99 },
];

// Get all products
const getProducts = (req, res) => {
  res.json(products);
};

// Get product by ID
const getProductById = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
};

// Create a new product
const createProduct = (req, res) => {
  const { name, price } = req.body;

  if (!name || price == null) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
};

// Update an existing product
const updateProduct = (req, res) => {
  const id = Number(req.params.id);
  const { name, price } = req.body;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  if (name != null) product.name = name;
  if (price != null) product.price = price;

  res.json(product);
};

// Delete a product
const deleteProduct = (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products.splice(index, 1);
  res.status(204).send();
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
