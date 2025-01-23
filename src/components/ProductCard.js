import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <h2>{product.brand}</h2>
      <p>{product.category}</p>
      <p>{product.price}</p>
    </div>
  );
};

export default ProductCard;