import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // API se data lane ka function
    const getProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/products");
        setProducts(response.data); // Data ko setProducts mein daal rahe hain
      } catch (error) {
        console.error("Products lane mein error aaya:", error);
      }
    };
    getProducts();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Hamare Latest Products</h1>
      
      {/* Agar products nahi hain toh loading dikhayein */}
      {products.length === 0 ? (
        <p>Products load ho rahe hain ya database khali hai...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          {products.map((product) => (
            <div key={product._id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
              <h2>{product.icon} {product.name}</h2>
              <p>Price: ₹{product.price}</p>
              <button style={{ backgroundColor: '#f0c14b', padding: '10px' }}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;