// Dashboard Component
// Main application page displaying sweets, search, filter, and admin features

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';

/**
 * Dashboard Component
 * Displays list of sweets with search/filter functionality
 * Allows users to purchase sweets
 * Allows admins to add/edit/delete sweets
 */
const Dashboard = () => {
  // State for sweets data
  const [sweets, setSweets] = useState([]);
  
  // State for search and filter inputs
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  
  // State for user role and admin features
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSweet, setNewSweet] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
  });
  const navigate = useNavigate();

  /**
   * Initialize component
   * Check authentication and load sweets data
   */
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    // Redirect to login if not authenticated
    if (!token) {
      navigate('/login');
    }
    
    // Set admin flag based on user role
    setIsAdmin(role === 'admin');
    
    // Load initial sweets data
    fetchSweets();
  }, [navigate]);

  /**
   * Fetch sweets from API
   * Optionally applies search/filter parameters
   */
  const fetchSweets = async () => {
    try {
      const token = localStorage.getItem('token');
      let url = 'http://localhost:5000/api/sweets';

      // Build search URL with filters if provided
      if (search || category || minPrice || maxPrice) {
        url = 'http://localhost:5000/api/sweets/search?';
        if (search) url += `name=${search}&`;
        if (category) url += `category=${category}&`;
        if (minPrice) url += `minPrice=${minPrice}&`;
        if (maxPrice) url += `maxPrice=${maxPrice}&`;
      }

      // Call API with authentication token
      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSweets(res.data);
    } catch (err) {
      console.error('Error fetching sweets:', err);
    }
  };

  /**
   * Handle search form submission
   * Applies filters and fetches matching sweets
   */
  const handleSearch = (e) => {
    e.preventDefault();
    fetchSweets();
  };

  /**
   * Add a new sweet product
   * Admin only operation
   */
  const handleAddSweet = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      // Call API to add new sweet
      await axios.post('http://localhost:5000/api/sweets', newSweet, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Clear form and reload sweets list
      setNewSweet({ name: '', category: '', price: '', quantity: '' });
      setShowAddForm(false);
      fetchSweets();
    } catch (err) {
      alert('Error adding sweet: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  /**
   * Handle sweet purchase
   * Prompts for quantity and processes purchase
   */
  const handlePurchase = async (sweetId) => {
    // Get quantity from user
    const quantity = prompt('Enter quantity:');
    if (!quantity) return;

    try {
      const token = localStorage.getItem('token');
      // Call purchase API endpoint
      await axios.post(
        `http://localhost:5000/api/sweets/${sweetId}/purchase`,
        { quantity: parseInt(quantity) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Purchase successful!');
      // Refresh sweets list to show updated quantities
      fetchSweets();
    } catch (err) {
      alert('Purchase failed: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  /**
   * Delete a sweet from inventory
   * Admin only operation
   */
  const handleDelete = async (sweetId) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      const token = localStorage.getItem('token');
      // Call delete API endpoint
      await axios.delete(`http://localhost:5000/api/sweets/${sweetId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Refresh sweets list
      fetchSweets();
    } catch (err) {
      alert('Delete failed: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  /**
   * Handle user logout
   * Clear authentication data and redirect to login
   */
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Header with logout button */}
      <header className="header">
        <h1>Sweet Shop Management</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      {/* Search and filter form */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category..."
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="number"
          placeholder="Min price..."
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max price..."
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Admin panel - only visible to admin users */}
      {isAdmin && (
        <div className="admin-section">
          <button onClick={() => setShowAddForm(!showAddForm)} className="add-btn">
            {showAddForm ? 'Cancel' : 'Add New Sweet'}
          </button>

          {/* Add sweet form - shown when admin clicks "Add New Sweet" */}
          {showAddForm && (
            <form onSubmit={handleAddSweet} className="add-sweet-form">
              <input
                type="text"
                placeholder="Name"
                value={newSweet.name}
                onChange={(e) => setNewSweet({ ...newSweet, name: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={newSweet.category}
                onChange={(e) => setNewSweet({ ...newSweet, category: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={newSweet.price}
                onChange={(e) => setNewSweet({ ...newSweet, price: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Quantity"
                value={newSweet.quantity}
                onChange={(e) => setNewSweet({ ...newSweet, quantity: e.target.value })}
                required
              />
              <button type="submit">Add Sweet</button>
            </form>
          )}
        </div>
      )}

      {/* Grid display of sweets */}
      <div className="sweets-grid">
        {sweets.map((sweet) => (
          <div key={sweet.id} className="sweet-card">
            <h3>{sweet.name}</h3>
            <p>
              <strong>Category:</strong> {sweet.category}
            </p>
            <p>
              <strong>Price:</strong> ${sweet.price}
            </p>
            <p>
              <strong>In Stock:</strong> {sweet.quantity}
            </p>
            {/* Purchase button disabled if out of stock */}
            <button
              onClick={() => handlePurchase(sweet.id)}
              disabled={sweet.quantity === 0}
              className="purchase-btn"
            >
              {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
            </button>
            {/* Delete button visible only to admin users */}
            {isAdmin && (
              <button onClick={() => handleDelete(sweet.id)} className="delete-btn">
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
