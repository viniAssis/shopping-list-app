const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Armazenamento em memória
let shoppingList = [];

// Listar itens
app.get('/items', (req, res) => {
  res.json(shoppingList);
});

// Adicionar item
app.post('/items', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Item name is required' });

  const newItem = { id: Date.now(), name };
  shoppingList.push(newItem);
  res.status(201).json(newItem);
});

// Remover item
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  shoppingList = shoppingList.filter(item => item.id !== id);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});