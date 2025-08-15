import React, { useState, useContext } from 'react';
import data from "../assets/Book.json";
import { Products } from './Product';
import "./Home.css";
import { cartContext } from '../App';

export const Home = () => {
  const [products] = useState(data);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(""); 

  const { cart, setCart } = useContext(cartContext);

  const booksPerPage = 20;

  //  products by search term
  const filteredProducts = products.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / booksPerPage);

  // Pagination
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredProducts.slice(indexOfFirstBook, indexOfLastBook);

  // Handlers
  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  const handleAddToCart = (book) => {
    if (!cart.some(item => item.id === book.id)) {
      setCart([...cart, book]);
    } else {
      alert("Book already in cart");
    }
  };

  return (
    <>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // reset to page 1 on search
          }}
          className="search-bar"
        />
      </div>
      <div className="product-container">
        {currentBooks.map(product => (
          <Products
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}  
            cart={cart}                   
          />
        ))}
      </div>
      <div className="pagination">
        <button onClick={handlePrev} disabled={currentPage === 1}>
          Prev
        </button>

        <span> Page {currentPage} of {totalPages} </span>

        <button onClick={handleNext} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </>
  );
};
