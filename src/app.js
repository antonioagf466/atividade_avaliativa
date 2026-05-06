const express = require('express');

const pedidosRoutes = require('./pedidosRoutes/routes');

const app = express();

app.use(express.json());

app.use('/pedidos', pedidosRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Pedidos atividade 1' });
});


module.exports = app;