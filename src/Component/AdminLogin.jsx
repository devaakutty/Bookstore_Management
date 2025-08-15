import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./AdminLogin.css";

export const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState('');

const [loading, setLoading] = useState(false);

const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  // Simulate delay
  setTimeout(() => {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('adminLoggedIn', 'true');
      navigate('/home');
    } else {
      setError('Invalid username or password');
    }
    setLoading(false);
  }, 1000);
};

  return (
  <div className="login-page">
  <div className="login-card">
    <div className="book-haven">
      <h1>Welcome To</h1>
      <h2>The Book Haven</h2>
    </div>

    <form onSubmit={handleLogin}>
      {error && <p className="error-message">{error}</p>}
      <input
        type="text"
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="Username"
        required
        aria-label="Admin Username"
      />
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Password"
        required
        aria-label="Admin Password"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  </div>
</div>

);
};