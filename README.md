# ExpressProductApi

A simple Product CRUD API using Node.js and Express.js with in-memory storage.

## Description

This API allows you to Create, Read, Update, and Delete products.  
Each product has:
- `id` (auto-generated)
- `name`
- `description`
- `price`

Data is stored in memory, so it resets when the server restarts.

## Installation

1. Clone the repository:

git clone <your-repo-url>
cd ExpressProductApi


2. Install dependencies:

npm install


3. Start the server:

node index.js


Server will run on `http://localhost:3000` (or port from `.env`).

## API Endpoints

### Create Product
- **POST** `/products`
- **Body (JSON)**:
{
"name": "Product Name",
"description": "Product Description",
"price": 100
}

- **Response**: Created product with `id`

### Get All Products
- **GET** `/products`
- **Response**: Array of all products

### Get Product by ID
- **GET** `/products/:id`
- **Response**: Product object or 404 if not found

### Update Product
- **PUT** `/products/:id`
- **Body (JSON)**: Fields to update (name, description, price)
- **Response**: Updated product or 404 if not found

### Delete Product
- **DELETE** `/products/:id`
- **Response**: Success message with deleted product or 404 if not found

## Notes
- Data is in-memory, no database is used.
- Make sure to send JSON in request bodies.

