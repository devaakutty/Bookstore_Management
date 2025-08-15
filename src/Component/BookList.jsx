import React, { useState } from "react";
import data from "../assets/Book.json";
import { useNavigate } from "react-router-dom";
import "./BookList.css";

export const BookList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 50;
  const totalPages = Math.ceil(data.length / booksPerPage);
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = data.slice(indexOfFirstBook, indexOfLastBook);

  const navigate = useNavigate();

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleBookClick = (bookId) => {
    navigate(`/booklist/${bookId}`);
  };

  return (
    <div className="booklist-container">
      <h1>Book List</h1>
      <div className="books-grid">
        {currentBooks.map(book => (
          <div
            key={book.id}
            className="book-card"
            onClick={() => handleBookClick(book.id)}
            style={{ cursor: "pointer" }}
          >
            <img src={book.image_url} alt={book.title} className="book-image" />
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">Author: {book.author}</p>
            <p className="book-price">
              Price: {book.amount} {book.currency}
            </p>
          </div>
        ))}
      </div>
      <div className="pagination">
        <button onClick={handlePrev} disabled={currentPage === 1}>Prev</button>
        <span> Page {currentPage} of {totalPages} </span>
        <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
      </div>
    </div>
  );
};
