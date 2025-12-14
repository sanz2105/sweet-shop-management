import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSweet, setNewSweet] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (!token) {
      navigate('/login');
    }
    setIsAdmin(role === 'admin');
    fetchSweets();
  }, [navigate]);

  const fetchSweets = async () => {
    try {
      const token = localStorage.getItem('token');
      let url = 'http://localhost:5000/api/sweets';

      if (search || category || minPrice || maxPrice) {
        url = 'http://localhost:5000/api/sweets/search?';
        if (search) url += `name=${search}&`;
        if (category) url += `category=${category}&`;
        if (minPrice) url += `minPrice=${minPrice}&`;
        if (maxPrice) url += `maxPrice=${maxPrice}&`;
      }

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSweets(res.data);
    } catch (err) {
      console.error('Error fetching sweets:', err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchSweets();
  };

  const handleAddSweet = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/sweets', newSweet, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewSweet({ name: '', category: '', price: '', quantity: '' });
      setShowAddForm(false);
      fetchSweets();
    } catch (err) {
      alert('Error adding sweet: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  const handlePurchase = async (sweetId) => {
    const quantity = prompt('Enter quantity:');
    if (!quantity) return;

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `http://localhost:5000/api/sweets/${sweetId}/purchase`,
        { quantity: parseInt(quantity) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Purchase successful!');
      fetchSweets();
    } catch (err) {
      alert('Purchase failed: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  const handleDelete = async (sweetId) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/sweets/${sweetId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSweets();
    } catch (err) {
      alert('Delete failed: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="header">
        <h1>Sweet Shop Management</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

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

      {isAdmin && (
        <div className="admin-section">
          <button onClick={() => setShowAddForm(!showAddForm)} className="add-btn">
            {showAddForm ? 'Cancel' : 'Add New Sweet'}
          </button>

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
            <button
              onClick={() => handlePurchase(sweet.id)}
              disabled={sweet.quantity === 0}
              className="purchase-btn"
            >
              {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
            </button>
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
