import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import './Menu.css';

const Menu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'below100', '100to500'
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState('');
  
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMenuItems();
  }, [filter]);

  const fetchMenuItems = async () => {
    setLoading(true);
    setError('');
    let url = '/api/menu';
    
    if (filter === 'below100') {
      url += '?maxPrice=100';
    } else if (filter === '100to500') {
      url += '?minPrice=100&maxPrice=500';
    }

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch menu');
      const data = await res.json();
      setItems(data);
    } catch (err) {
      setError('Could not load menu items. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    if (!user) {
      return navigate('/login');
    }
    
    addToCart(item);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h2 className="title">Our Menu</h2>
        <div className="filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Items
          </button>
          <button 
            className={`filter-btn ${filter === 'below100' ? 'active' : ''}`}
            onClick={() => setFilter('below100')}
          >
            Below ₹100
          </button>
          <button 
            className={`filter-btn ${filter === '100to500' ? 'active' : ''}`}
            onClick={() => setFilter('100to500')}
          >
            ₹100 - ₹500
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="menu-grid">
          {items.map((item) => (
            <div key={item._id} className="menu-card">
              <img src={item.imageUrl} alt={item.name} className="menu-img" />
              <div className="menu-info">
                <div className="menu-title-price">
                  <h3 className="menu-title">{item.name}</h3>
                  <span className="menu-price">₹{item.price}</span>
                </div>
                <p className="menu-desc">{item.description}</p>
                <button 
                  className="btn btn-primary order-btn"
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 && !loading && (
            <p>No menu items found for this filter.</p>
          )}
        </div>
      )}

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>Added to Cart!</h3>
            <p>Item has been added to your cart.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;