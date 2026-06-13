import React from 'react';

function Cart({ cart }) {
  return (
    <div className="main-content">
      <h1>Aapka Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <p>Aapka cart abhi khali hai. Kuch products add karein!</p>
      ) : (
        <div className="cart-list">
          {cart.map((item, index) => (
            <div key={index} className="product-card">
              <div className="product-icon">{item.icon}</div>
              <h3>{item.name}</h3>
              <p className="price">₹ {item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;