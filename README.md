# Product API

A simple Node.js REST API for managing products using Express.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the server:
   ```bash
   npm start
   ```

The server will run on **http://localhost:4000**

## Testing with Thunder Client

Thunder Client is a built-in API testing extension in VS Code. Use these endpoints:

### Base URL
```
http://localhost:4000
```

### Endpoints

#### 1. Get All Products
- **Method**: GET
- **URL**: `http://localhost:4000/api/products`
- **Response**: Array of all products

#### 2. Get Product by ID
- **Method**: GET
- **URL**: `http://localhost:4000/api/products/1`
- **Response**: Single product object

#### 3. Create New Product
- **Method**: POST
- **URL**: `http://localhost:4000/api/products`
- **Headers**: `Content-Type: application/json`
- **Body** (JSON):
  ```json
  {
    "name": "New Product",
    "price": 49.99
  }
  ```

#### 4. Update Product
- **Method**: PUT
- **URL**: `http://localhost:4000/api/products/1`
- **Headers**: `Content-Type: application/json`
- **Body** (JSON):
  ```json
  {
    "name": "Updated Product",
    "price": 59.99
  }
  ```

#### 5. Delete Product
- **Method**: DELETE
- **URL**: `http://localhost:4000/api/products/1`

## Project Structure

```
Homework_Node/
├── controllers/
│   └── productController.js    # Business logic
├── routes/
│   └── route_product.js        # API routes
├── app.js                       # Express app setup
├── server.js                    # Server entry point
├── .env                         # Environment variables
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Sample Data

The API comes with 3 sample products:
- Product 1 ($9.99)
- Product 2 ($19.99)
- Product 3 ($29.99)

## Environment Variables

- `PORT` - Server port (default: 4000)
