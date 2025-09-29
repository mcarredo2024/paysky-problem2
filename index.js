/**
 * Simple Marketplace Node.js API
 *
 * Project Structure:
 *
 * 1. routes/         Define the HTTP endpoints and route mappings.
 *                    Each file corresponds to a domain (e.g., users, products)
 *                    and delegates requests to the relevant controller functions.
 *
 * 2. controllers/    Contain the business logic for each entity.
 *                    Controllers handle validation, processing, and responses.
 *
 * 3. models/         Represent entities and data storage.
 *                    Provide methods for CRUD operations (in-memory or database).
 *
 * 4. utils/          Helper functions and utilities used across the project.
 *                    Example: ID generator, date formatting, etc.
 */

// import dependencies
const express = require('express');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');

// initialize express app
const app = express();

// middleware to parse JSON request bodies
app.use(express.json());

// health check route
app.get('/', (req, res) => {
  res.send('API Server is running :-)');
});

// mount routes for requests
app.use('/users', userRoutes);
app.use('/products', productRoutes);

// start server on port 3000
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
