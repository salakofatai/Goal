const express = require('express');
const app = express();
const port = 3001;


app.use(express.json());

const product= [
  { id: 1, name: 'TECON', price: 10.99, category: 'Electronics', color: 'Black', size: 'Medium' },
  { id: 2, name: 'SOFTCODE', price: 19.99, category: 'Clothing', color: 'White', size: 'Large' },
  { id: 3, name: 'LAPTOP', price: 5.99, category: 'Electronics', color: 'Blue', size: 'Small' },
  { id: 4, name: 'Printer', price: 29.99, category: 'Electronics', color: 'Red', size: 'Large' }
];



app.get('/api/products', (req, res) => {
  res.json(product);
});

app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productItem = product.find(p => p.id === id);
  if (productItem) {
    res.json(productItem);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const { name, price, category, color, size } = req.body;
  const newProduct = {  
    id: product.length > 1 ? Math.max(...product.map(p => p.id)) + 1 : 1,
    name,
    price,
    category,
    color,
    size        
  };
  product.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productItem = product.find(p => p.id ===  id);
  if (productItem) {
    const { name, price, category, color, size } = req.body;
    Object.assign(productItem, { name, price, category, color, size });
    res.json(productItem);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = product.findIndex(p => p.id === id);
  if (index !== -1) {
    product.splice(index, 1);
    res.json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});