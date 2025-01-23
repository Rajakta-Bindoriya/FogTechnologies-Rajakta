/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/

import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Header from './components/Header';
import ProductList from './components/ProductList';
import FilterSort from './components/FilterSort';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  const [sort, setSort] = useState('');
  const [filter, setFilter] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  return (
    <div className="App">
      <LandingPage />
      <Header />
      <FilterSort setSort={setSort} setFilter={setFilter} />
      <ProductList sort={sort} filter={filter} page={page} limit={limit} />
      <Footer />
    </div>
  );
};

export default App;