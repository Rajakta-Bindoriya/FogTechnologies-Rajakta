import React from 'react';
import './FilterSort.css';

const FilterSort = ({ setSort, setFilter }) => {
  const handleSortChange = (e) => {
    setSort(e.target.value);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filter-sort">
      <select onChange={handleSortChange}>
        <option value="">Sort by</option>
        <option value="price">Price</option>
        <option value="brand">Brand</option>
      </select>
      <input type="text" name="brand" placeholder="Brand" onChange={handleFilterChange} />
      <input type="text" name="category" placeholder="Category" onChange={handleFilterChange} />
      <input type="number" name="minPrice" placeholder="Min Price" onChange={handleFilterChange} />
      <input type="number" name="maxPrice" placeholder="Max Price" onChange={handleFilterChange} />
    </div>
  );
};

export default FilterSort;