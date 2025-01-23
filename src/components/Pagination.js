import React from 'react';
import './Pagination.css';

const Pagination = ({ total, page, limit, setPage }) => {
  const pages = [];
  for (let i = 1; i <= Math.ceil(total / limit); i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      {pages.map(num => (
        <button key={num} onClick={() => setPage(num)}>{num}</button>
      ))}
    </div>
  );
};

export default Pagination;