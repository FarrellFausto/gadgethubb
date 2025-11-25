const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_PATH = path.join(__dirname, 'data', 'products.json');

const readProducts = () => {
  const file = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(file);
};

const writeProducts = (products) => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(products, null, 2), 'utf-8');
};

const apiMetadata = {
  name: 'GadgetHub API',
  version: '1.1.0',
  description: 'RESTful API untuk katalog produk GadgetHub dengan CRUD',
};

app.use(cors());
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({
    ...apiMetadata,
    endpoints: [
      '/api/products',
      '/api/products/:id',
      '/api/categories',
    ],
  });
});

app.get('/api/products', (req, res) => {
  const { category, search } = req.query;
  let result = readProducts();

  if (category) {
    result = result.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase(),
    );
  }

  if (search) {
    const keyword = search.toLowerCase();
    result = result.filter((product) => product.name.toLowerCase().includes(keyword));
  }

  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const product = readProducts().find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  return res.json(product);
});

app.post('/api/products', (req, res) => {
  const { name, category, price, image, rating, description, specs = {} } = req.body;

  if (!name || !category || typeof price === 'undefined') {
    return res.status(400).json({ message: 'Name, category, dan price wajib diisi' });
  }

  const products = readProducts();
  const newProduct = {
    id: products.length ? Math.max(...products.map((item) => item.id)) + 1 : 1,
    name,
    category,
    price,
    image: image || '',
    rating: typeof rating === 'number' ? rating : 0,
    description: description || '',
    specs,
  };

  products.push(newProduct);
  writeProducts(products);

  return res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const products = readProducts();
  const productIndex = products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  const existingProduct = products[productIndex];
  const updatedProduct = {
    ...existingProduct,
    ...req.body,
    id: existingProduct.id,
    specs: req.body.specs || existingProduct.specs,
  };

  products[productIndex] = updatedProduct;
  writeProducts(products);

  return res.json(updatedProduct);
});

app.delete('/api/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const products = readProducts();
  const productIndex = products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];
  writeProducts(products);

  return res.json({ message: 'Produk berhasil dihapus', product: deletedProduct });
});

app.get('/api/categories', (req, res) => {
  const categories = [...new Set(readProducts().map((product) => product.category))];
  res.json(categories);
});

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak tersedia' });
});

app.listen(PORT, () => {
  console.log(`✅ GadgetHub API running on http://localhost:${PORT}`);
});

