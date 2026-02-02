import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './OrdersDashboard.css';

const API_URL = '/api';

function OrdersDashboard() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, currentPage]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      let url = `${API_URL}/orders?page=${currentPage}`;
      if (statusFilter) url += `&status=${statusFilter}`;
      
      const response = await axios.get(url);
      setOrders(response.data.orders);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Error fetching orders');
    }
    setLoading(false);
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.patch(`${API_URL}/orders/${id}/status`, { status: newStatus });
      fetchOrders();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating order status');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': '#ff9800',
      'Preparing': '#2196F3',
      'Ready': '#4CAF50',
      'Delivered': '#8BC34A',
      'Cancelled': '#f44336'
    };
    return colors[status] || '#999';
  };

  const toggleExpand = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="orders-dashboard">
      <h1>Orders Dashboard</h1>

      <div className="controls">
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Preparing">Preparing</option>
          <option value="Ready">Ready</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {loading && <div className="loading">Loading...</div>}

      <div className="orders-list">
        {orders.map(order => (
          <div key={order._id} className="order-card">
            <div className="order-header" onClick={() => toggleExpand(order._id)}>
              <div className="order-info">
                <h3>Order #{order.orderNumber}</h3>
                <p className="customer-name">{order.customerName}</p>
                <p className="table-info">Table {order.tableNumber}</p>
                <p className="date-info">{new Date(order.createdAt).toLocaleString()}</p>
              </div>
              <div className="order-summary">
                <p className="total-amount">${order.totalAmount?.toFixed(2)}</p>
                <span 
                  className="status-badge" 
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status}
                </span>
              </div>
            </div>

            {expandedOrder === order._id && (
              <div className="order-details">
                <h4>Order Items:</h4>
                <ul className="items-list">
                  {order.items.map((item, index) => (
                    <li key={index}>
                      <span className="item-name">
                        {item.menuItem?.name || 'Unknown Item'}
                      </span>
                      <span className="item-quantity">x {item.quantity}</span>
                      <span className="item-price">${item.price?.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>

                <div className="status-update">
                  <label>Update Status:</label>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Ready">Ready</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {!loading && orders.length === 0 && (
        <div className="no-orders">No orders found</div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default OrdersDashboard;
