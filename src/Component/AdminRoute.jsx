
import { Navigate } from 'react-router-dom';

export const AdminRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
  return isLoggedIn ? children ?? <div>Loading...</div> : <Navigate to="/admin/login" />;
  // console.log("Admin logged in:", isLoggedIn);
  // return isLoggedIn ? children : <Navigate to="/admin/login" />;
  
};