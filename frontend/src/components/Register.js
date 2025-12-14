// Register Component
// Handles new user account creation

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import API_URL from '../config/api';
import '../styles/Auth.css';

/**
 * Register Component
 * Allows new users to create an account
 * Automatically logs in user after registration
 */
const Register = () => {
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  /**
   * Handle registration form submission
   * Creates new user account and logs them in
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Call registration API endpoint
      const res = await axios.post(`${API_URL}/api/auth/register`, {
        email,
        password,
      });
      
      // Store authentication data in localStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.userId);
      
      // Redirect to dashboard on successful registration
      navigate('/dashboard');
    } catch (err) {
      // Display error message (e.g., email already exists)
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Register</h2>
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
        <button type="submit">Register</button>
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
};

export default Register;
