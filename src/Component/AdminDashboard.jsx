import { useNavigate } from 'react-router-dom';
// import "./AdminLogin.css";
// import "./AdminDashboard.css";

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    const confirm = window.confirm("Are you sure you want to logout?");
    if (confirm) {
        localStorage.removeItem('adminLoggedIn');
        navigate('/admin/login');
    }
};
  return (
    <div className="admin-dashboard">
      {/* <h2>Welcome to Admin Dashboard</h2> */}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};
