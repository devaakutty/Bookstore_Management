import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../assets/Book.json";
import "./BookDetails.css";

export const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const book = data.find(b => b.id.toString() === id);

  if (!book) return <p>Book not found!</p>;

  return (
    <div className="book-detail-container">
      <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
      <div className="book-detail-card">
        <img src={book.image_url} alt={book.title} className="book-image" />
        <div className="book-info">
          <h1>{book.title}</h1>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Price:</strong> {book.amount} {book.currency}</p>
          <p><strong>Currency:</strong>{book.currency}</p>
          <p><strong>Publish_date:</strong>{book.publish_date}</p>
          {book.description && <p><strong>Description:</strong> {book.description}</p>}
          <p><strong>Language:</strong>{book.language}</p>
        </div>
      </div>
    </div>
  );
};
