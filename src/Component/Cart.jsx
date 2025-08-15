import React, { useEffect, useState, useContext } from 'react';
import "./Cart.css";
import { cartContext } from '../App';

export const Cart = () => {
  const { cart, setCart } = useContext(cartContext);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(cart.reduce((acc, curr) => acc + parseFloat(curr.amount), 0));
  }, [cart]);

  const handleRemove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };


  const handleBuy = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
    } else {
      alert(`Purchase successful! Total: ${total.toFixed(2)} USD`);
      setCart([]); 
    }
  };

  return (
    <>
      <h1 className='cart-heading'>Cart Products</h1>
      <div className='cart-container'>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((product) => (
            <div className='cart-product' key={product.id}>
              <div className="img">
                <img src={product.image_url} alt={product.title} />
              </div>
              <div className="car-product-details">
                <h3>{product.title}</h3>
                <p>Price: {product.amount} USD</p>
                <button className="remove-btn" onClick={() => handleRemove(product.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <h2 className='cart-amount'>Total Amount: {total.toFixed(2)} USD</h2>
      <div className="buy-btn" onClick={handleBuy}>Buy</div>
      
    </>
  );
};