import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MenuManagement from './components/MenuManagement';
import OrdersDashboard from './components/OrdersDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <h2 className="nav-title">🍽️ Restaurant Dashboard</h2>
            <div className="nav-links">
              <Link to="/" className="nav-link">Menu Management</Link>
              <Link to="/orders" className="nav-link">Orders</Link>
            </div>
          </div>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<MenuManagement />} />
            <Route path="/orders" element={<OrdersDashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
