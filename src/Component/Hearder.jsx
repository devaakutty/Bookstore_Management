import { Link } from 'react-router-dom';
import "./Hearder.css";
import { AdminDashboard } from './AdminDashboard';

export const Hearder = ({ cart }) => {
  const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
  };

  return (
    <div className="navbar">
      <div className="logo">Book Haven</div>
      <nav>
        <ul className="nav-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/booklist">BookList</Link></li>          
          <li><Link to="/cart"><span className="cart-count">{cart?.length || 0}</span> View Cart</Link></li>
          <li><button onClick={toggleDarkMode}>Mode Swing</button></li>
          <li><AdminDashboard/></li>
        </ul>
      </nav>
    </div>
  );
};
