const express = require('express');
const helmet = require('helmet');
const { body, validationResult } = require('express-validator');

const app = express();
app.use(helmet());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.json({ message: 'API DevSecOps funcionando', status: 'ok' });
});

// Ruta de login con validacion
app.post('/login', [
  body('username').isLength({ min: 3 }).trim().escape(),
  body('password').isLength({ min: 6 })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Simulacion de autenticacion
  const { username } = req.body;
  res.json({ message: Bienvenido,  });
});

// Ruta de productos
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
