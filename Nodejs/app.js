
const express = require('express');

const PORT = 4000;

const server = express();

// Root Route
server.get('/', (req, res) => {
    res.status(200).send("Welcome to Express Server");
});

// Home Route
server.get('/home', (req, res) => {
    res.status(200).send("Welcome to Home Page");
});

// Products Route
server.get('/products', (req, res) => {

    const product = [
        {
            prod_id: 100,
            prod_name: 'Mobile'
        },
        {
            prod_id: 101,
            prod_name: 'Laptop'
        }
    ];

    res.status(200).json(product);
});

// Start Server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/`);
});
