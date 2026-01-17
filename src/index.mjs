import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve('./src/.env') }); // points to your .env in src
console.log('JWT Secret:', process.env.JWT_SECRET);  // this should now print your key


import express from 'express';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = process.env.PORT || 3000;


// Enable JSON parsing, middleware is a fuction tht is invoke before sending api request is made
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

const users = [
    { id:1, username: 'admin', password: 'admin123', role: 'admin'},
    { id:2, username: 'user', password: 'user123', role: 'user'},
];

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    //check if user exists
    const user = users.find(u => u.username === username && u.password === password);

if (!user) {
    return res.status(401).send({ msg: 'Invalid username or password' });
}

//generate jwt token
const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
);
return res.send({ token });

});

//authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).send({ msg: 'No token provided, token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).send({ msg: 'Invalid token or expired token' });
        }
        req.user = user;
        next();
    });
};

//authorization middleware
const authorize = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).send({ msg: 'Access denied, insufficient permissions' });
        }
        next();
    };
};



// GET all products (with filter)

app.get('/api/products', authenticateToken, (req, res) => {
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
app.get('/api/products/:id', authenticateToken, (req, res) => {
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



//how to create a post
app.post(`/api/products`, authenticateToken, authorize(['admin']), (req, res) => {
console.log(req.body);
const { body } = req;
const NewProduct = {id: shopProducts[shopProducts.length -1].id + 1, ...body };
shopProducts.push(NewProduct);
return res.status(200).send(NewProduct);


});


//we have put and patch request in which patch req update the 
//request partially but put req update the entire require

// PUT – replace entire product
app.put('/api/products/:id', authenticateToken, authorize(['admin']), (req, res) => {
    const { body, params: { id } } = req;

    const parsedId = parseInt(id);
    if (isNaN(parsedId)) return res.sendStatus(400);

    const findProductIndex = shopProducts.findIndex(
        (product) => product.id === parsedId
    );
    if (findProductIndex === -1) return res.sendStatus(404);

    shopProducts[findProductIndex] = { id: parsedId, ...body };
    return res.sendStatus(200);
});



// PATCH – update part of product
app.patch('/api/products/:id', authenticateToken, authorize(['admin']), (req, res) => {
    const { body, params: { id } } = req;

    const parsedId = parseInt(id);
    if (isNaN(parsedId)) return res.sendStatus(400);

    const findProductIndex = shopProducts.findIndex(
        (product) => product.id === parsedId
    );
    if (findProductIndex === -1) return res.sendStatus(404);

    shopProducts[findProductIndex] = {
        ...shopProducts[findProductIndex],
        ...body
    };
    return res.sendStatus(200);
});


// DELETE – remove product
app.delete('/api/products/:id', authenticateToken, authorize(['admin']), (req, res) => {
    const { params: { id } } = req;

    const parsedId = parseInt(id);
    if (isNaN(parsedId)) return res.sendStatus(400);

    const findProductIndex = shopProducts.findIndex(
        (product) => product.id === parsedId
    );
    if (findProductIndex === -1) return res.sendStatus(404);

    shopProducts.splice(findProductIndex, 1);
    return res.sendStatus(200);
});



// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
