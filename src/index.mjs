import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Enable JSON parsing
app.use(express.json());

// In-memory product array
let shopProducts = [
    { id: 1, name: "Laptop", price: 500 },
    { id: 2, name: "Smartphone", price: 300 },
    { id: 3, name: "Tablet", price: 310 },
    { id: 4, name: "Monitor", price: 158 },
    { id: 5, name: "Speaker", price: 58 },
    { id: 6, name: "Keyboard", price: 45 },
    { id: 7, name: "Mouse", price: 25 },
    { id: 8, name: "Printer", price: 120 },
    { id: 9, name: "Headphones", price: 75 },
    { id: 10, name: "Webcam", price: 90 }
];


// GET all products (with filter)

app.get('/api/products', (req, res) => {
    const { filter, value } = req.query;

    if (filter && value) {
        const filtered = shopProducts.filter(product =>
            product[filter] &&
            product[filter].toString().toLowerCase().includes(value.toLowerCase())
        );
        return res.send(filtered);
    }

    return res.send(shopProducts);
});


// GET product by ID
app.get('/api/products/:id', (req, res) => {
    const parsedId = parseInt(req.params.id);

    if (isNaN(parsedId)) {
        return res.status(400).send({ msg: 'Bad Request. Invalid ID.' });
    }

    const findProduct = shopProducts.find(product => product.id === parsedId);

    if (!findProduct) {
        return res.status(404).send({ msg: `Product with ID ${parsedId} not found.` });
    }

    return res.send(findProduct);
});


// CREATE a new product

app.post('/api/products', (req, res) => {
    const { name, price } = req.body;

    if (!name || price === undefined) {
        return res.status(400).send({ msg: 'Please provide both name and price.' });
    }

    // Generate a new ID
    const newId = shopProducts.length > 0 ? Math.max(...shopProducts.map(p => p.id)) + 1 : 1;

    const newProduct = { id: newId, name, price };
    shopProducts.push(newProduct);

    return res.status(201).send(newProduct);
});

// UPDATE a product by ID
app.put('/api/products/:id', (req, res) => {
    const parsedId = parseInt(req.params.id);
    const { name, price } = req.body;

    if (isNaN(parsedId)) {
        return res.status(400).send({ msg: 'Bad Request. Invalid ID.' });
    }

    const productIndex = shopProducts.findIndex(p => p.id === parsedId);

    if (productIndex === -1) {
        return res.status(404).send({ msg: `Product with ID ${parsedId} not found.` });
    }

    // Update only the fields provided
    if (name !== undefined) shopProducts[productIndex].name = name;
    if (price !== undefined) shopProducts[productIndex].price = price;

    return res.send(shopProducts[productIndex]);
});

// DELETE a product by ID
app.delete('/api/products/:id', (req, res) => {
    const parsedId = parseInt(req.params.id);

    if (isNaN(parsedId)) {
        return res.status(400).send({ msg: 'Bad Request. Invalid ID.' });
    }

    const productIndex = shopProducts.findIndex(p => p.id === parsedId);

    if (productIndex === -1) {
        return res.status(404).send({ msg: `Product with ID ${parsedId} not found.` });
    }

    const deletedProduct = shopProducts.splice(productIndex, 1);

    return res.send({ msg: 'Product deleted successfully.', product: deletedProduct[0] });
});


// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
