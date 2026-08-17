const express = require('express');
const productsRouter = require('./routes/products');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/products', productsRouter);

// Welcome route
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Products API</title></head>
      <body>
        <h1>Welcome</h1>
        <p>Available endpoints:</p>
        <ul>
          <li>GET /products</li>
          <li>GET /products/:id</li>
          <li>POST /products</li>
          <li>PUT /products/:id</li>
          <li>DELETE /products/:id</li>
        </ul>
      </body>
    </html>
  `);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});