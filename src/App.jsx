
import React, { useState, createContext } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navigate } from 'react-router-dom';
import { Hearder } from "./Component/Hearder";
import { Home } from "./Component/Home";
import { Cart } from "./Component/Cart";
import { BookList } from "./Component/BookList";
import { BookDetail } from "./Component/BookDetails";
import { AdminLogin } from "./Component/AdminLogin";
import { AdminDashboard } from "./Component/AdminDashboard";
import { AdminRoute } from "./Component/AdminRoute";
import "./App.css";

export const cartContext = createContext();

const AppContent = () => {
  const location = useLocation();
  const [cart, setCart] = useState([]);

  const hideHeader = location.pathname === "/admin/login"; 

  return (
    <cartContext.Provider value={{ cart, setCart }}>
      {!hideHeader && <Hearder cart={cart} />}
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/" element={<Navigate to="/admin/login" replace />} />
        <Route path="*" element={<Navigate to="/admin/login" />} />
        <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/home" element={<Home />} />
        <Route path="/booklist" element={<BookList />} />
        <Route path="/booklist/:id" element={<BookDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </cartContext.Provider>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
