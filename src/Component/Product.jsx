import React, { useContext } from "react";
import { cartContext } from "../App";
// import "./Home.css";
import "./product.css";

export const Products = ({ product }) => {
  const { cart, setCart } = useContext(cartContext);

  const addCart = () => setCart([...cart, product]);
  const removeCart = () => setCart(cart.filter((c) => c.id !== product.id));

  const isInCart = cart.some((c) => c.id === product.id);

  const name =
    product.title.length > 21
      ? product.title.substring(0, 20) + ".."
      : product.title;

  return (
    <div className="product">
      <img src={product.image_url} alt={product.title} />
      <h3>{name}</h3>
      <p>Author: {product.author}</p>
      <p>Price: ${product.amount}</p>
      {isInCart ? (
        <button className="btn-remove" onClick={removeCart}>
          Remove from Cart
        </button>
      ) : (
        <button onClick={addCart}>Add to Cart</button>
      )}
    </div>
  );
};
