import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// A Product CRUD API using Express.js with in-memory storage.
// In a real-world application, you would typically use a database.
// This example demonstrates basic CRUD operations for products.
// Each product has an id, name, description, and price.
// The API supports the following operations:

// Create a product

// Get a product by ID

// Get all products

// Update a product

// Delete a product


// For simplicity, this example uses an array to store products.
let products = [];

// Middleware to parse JSON bodies
app.use(express.json());

// Start the server

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send('Welcome to the Product API 2025');
});

app.post('/products', (req, res) => {
    const productData = req.body;

    if (!productData.name || typeof productData.name !== 'string') {
        return res.status(400).json({ error: "Name must be a non-empty string" });
    }

    if (!productData.price || typeof productData.price !== 'number') {
        return res.status(400).json({ error: "Price must be a number" });
    }


    const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;

    const newProduct = {
        id: newId,
        name: productData.name,
        description: productData.description || "",
        price: parseFloat(productData.price)
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
});


app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id); // convert the string to a number
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
})

app.put('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    const { name, description, price } = req.body;

    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = price;

    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Product not found" });
    }

    const deletedProduct = products.splice(index, 1)[0];

    res.json({ message: "Product deleted successfully", product: deletedProduct });
});




