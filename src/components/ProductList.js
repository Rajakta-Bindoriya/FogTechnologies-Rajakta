import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import Pagination from './Pagination';
import './ProductList.css';

const ProductList = ({ sort, filter, page, limit, setPage }) => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const[loading, setLoading]=useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
    try{
      const res = await fetch('http://localhost:5000/products?sort=${sort}&filter=${JSON.stringify(filter)}&page=${page}&limit=${limit}');
      const data = await res.json();
      setProducts(data.data);
      setTotal(data.total);
      setLoading(false);
    }
    catch(error)
    {
        console.error('Error fetching products:',error);
        setLoading(false);
    }
    };

    fetchProducts();
  }, [sort, filter, page, limit]);

    if(loading)
    {
        return <p>Loading.....</p>;
    }

  return (
    <div>
      <div className="product-list">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination total={total} page={page} limit={limit} setPage={setPage}/>
    </div>
  );
};

export default ProductList;