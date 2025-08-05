import React, { useState } from 'react';
import './App.css';
import ProductsList from './components/ProductsList';
import AddProduct from './components/AddProduct';

function App() {
  const [products, setProducts] = useState([]);

  const handleProductAdded = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  return (
    <div className="App">
      <h1> product </h1>
      <AddProduct onProductAdded={handleProductAdded} />
      <ProductsList />
    </div>
  );
}

export default App;
