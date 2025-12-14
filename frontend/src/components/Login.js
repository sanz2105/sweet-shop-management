// Login Component
// Handles user authentication with email and password

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import API_URL from '../config/api';
import '../styles/Auth.css';

/**
 * Login Component
 * Allows users to authenticate using email and password
 * Stores JWT token and user data in localStorage
 */
const Login = () => {
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  /**
   * Handle login form submission
   * Sends credentials to backend API
   * Stores token on success and redirects to dashboard
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Call login API endpoint
      const res = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });
      
      // Store authentication data in localStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.userId);
      localStorage.setItem('role', res.data.role);
      
      // Redirect to dashboard on successful login
      navigate('/dashboard');
    } catch (err) {
      // Display error message to user
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        <p>
          Don't have an account? <a href="/register">Register</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
