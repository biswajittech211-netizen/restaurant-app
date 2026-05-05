import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders', {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      if (!res.ok) throw new Error('Failed to fetch orders');

      const data = await res.json();
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="user-details">
          <h2>Welcome, {user.name}!</h2>
          <p>Email: {user.email}</p>
        </div>
      </div>

      <div className="orders-section">
        <h3>Your Order History</h3>
        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="spinner"></div>
        ) : orders.length === 0 ? (
          <p>You haven't placed any orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-info">
                <h4>Order #{order._id.substring(0, 8)}</h4>
                <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                <p>Items: {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}</p>
              </div>
              <div className="order-summary">
                <div className="order-total">₹{order.totalPrice}</div>
                <div className="order-status">{order.status}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;