import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login'; // Naya Login page import kiya
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Backend se data lane mein error:", error);
      });
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} Cart mein add ho gaya!`);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        
        <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', backgroundColor: '#232f3e', color: 'white' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            <h2>Apna Store</h2>
          </Link>
          
          <div className="nav-links" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>
              👤 Login
            </Link>
            <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>
              🛒 Cart: <strong>{cart.length}</strong>
            </Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} />} />
          <Route path="/login" element={<Login />} /> {/* Naya Route */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;