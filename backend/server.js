const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Mock data
let products = [
  // Add your product data here
  {id:1, brand:"BrandA", category:"Category1", price: 100}, {id:2, brand:"BrandB", category:"Category2", price: 200}
];

// Pagination
app.get('/products', (req, res) => {
  const { page = 1, limit = 10, sort, filter } = req.query;
  let sortedProducts = [...products];

  // Sorting
  if (sort === 'price') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sort === 'brand') {
    sortedProducts.sort((a, b) => a.brand.localeCompare(b.brand));
  }

  // Filtering
  if (filter) {
    const filters = JSON.parse(filter);
    sortedProducts = sortedProducts.filter(product => {
      return (!filters.brand || product.brand === filters.brand) &&
             (!filters.category || product.category === filters.category) &&
             (!filters.minPrice || product.price >= filters.minPrice) &&
             (!filters.maxPrice || product.price <= filters.maxPrice);
    });
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedProducts = sortedProducts.slice(startIndex, endIndex);

  res.json({
    total: sortedProducts.length,
    page: parseInt(page),
    limit: parseInt(limit),
    data: paginatedProducts
  });
});

app.listen(port, () => {
  console.log('Server running on http://localhost:3000');
});