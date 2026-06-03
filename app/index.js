const express = require('express');
const helmet = require('helmet');
const { body, validationResult } = require('express-validator');

const app = express();
app.use(helmet());
app.use(express.json());

// VULNERABILIDAD INTENCIONAL: secreto hardcodeado (para demo)
const DB_PASSWORD = "admin123secreto";
const API_KEY = "sk-1234567890abcdef";

app.get('/', (req, res) => {
  res.json({ message: 'API DevSecOps funcionando', status: 'ok' });
});

app.post('/login', [
  body('username').isLength({ min: 3 }).trim().escape(),
  body('password').isLength({ min: 6 })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { username } = req.body;
  res.json({ message: Bienvenido,  });
});

app.get('/products', (req, res) => {
  const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Mouse', price: 25 }
  ];
  res.json(products);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(Servidor corriendo en puerto );
});

module.exports = app;
