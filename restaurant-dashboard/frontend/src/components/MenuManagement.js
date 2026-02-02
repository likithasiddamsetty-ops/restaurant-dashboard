import React, { useState, useEffect } from 'react';
import axios from 'axios';
import useDebounce from '../hooks/useDebounce';
import './MenuManagement.css';

const API_URL = '/api';

function MenuManagement() {
  const [menuItems, setMenuItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Appetizer',
    price: '',
    ingredients: '',
    preparationTime: '',
    imageUrl: ''
  });

  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    fetchMenuItems();
  }, [debouncedSearch, category]);

  const fetchMenuItems = async () => {
    setLoading(true);
    try {
      let url = `${API_URL}/menu`;
      
      if (debouncedSearch) {
        url = `${API_URL}/menu/search?q=${debouncedSearch}`;
      } else if (category) {
        url = `${API_URL}/menu?category=${category}`;
      }
      
      const response = await axios.get(url);
      setMenuItems(response.data);
    } catch (error) {
      console.error('Error fetching menu items:', error);
      alert('Error fetching menu items');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        price: Number(formData.price),
        preparationTime: Number(formData.preparationTime),
        ingredients: formData.ingredients.split(',').map(i => i.trim())
      };
      
      if (editingItem) {
        await axios.put(`${API_URL}/menu/${editingItem._id}`, data);
      } else {
        await axios.post(`${API_URL}/menu`, data);
      }
      
      setShowForm(false);
      setEditingItem(null);
      setFormData({
        name: '',
        description: '',
        category: 'Appetizer',
        price: '',
        ingredients: '',
        preparationTime: '',
        imageUrl: ''
      });
      fetchMenuItems();
    } catch (error) {
      console.error('Error saving menu item:', error);
      alert('Error saving menu item');
    }
  };

  const toggleAvailability = async (id, currentStatus) => {
    // Optimistic update
    setMenuItems(items =>
      items.map(item =>
        item._id === id ? { ...item, isAvailable: !currentStatus } : item
      )
    );

    try {
      await axios.patch(`${API_URL}/menu/${id}/availability`);
    } catch (error) {
      // Rollback on error
      setMenuItems(items =>
        items.map(item =>
          item._id === id ? { ...item, isAvailable: currentStatus } : item
        )
      );
      alert('Failed to update availability');
    }
  };

  const deleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`${API_URL}/menu/${id}`);
        fetchMenuItems();
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Error deleting item');
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      category: item.category,
      price: item.price.toString(),
      ingredients: item.ingredients.join(', '),
      preparationTime: item.preparationTime.toString(),
      imageUrl: item.imageUrl || ''
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
    setFormData({
      name: '',
      description: '',
      category: 'Appetizer',
      price: '',
      ingredients: '',
      preparationTime: '',
      imageUrl: ''
    });
  };

  return (
    <div className="menu-management">
      <h1>Menu Management</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search menu items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          <option value="Appetizer">Appetizer</option>
          <option value="Main Course">Main Course</option>
          <option value="Dessert">Dessert</option>
          <option value="Beverage">Beverage</option>
        </select>

        <button onClick={() => setShowForm(!showForm)} className="add-button">
          {showForm ? 'Cancel' : 'Add New Item'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="item-form">
          <h3>{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
          <input
            type="text"
            placeholder="Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="Appetizer">Appetizer</option>
            <option value="Main Course">Main Course</option>
            <option value="Dessert">Dessert</option>
            <option value="Beverage">Beverage</option>
          </select>
          <input
            type="number"
            step="0.01"
            placeholder="Price *"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Ingredients (comma separated)"
            value={formData.ingredients}
            onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
          />
          <input
            type="number"
            placeholder="Preparation Time (minutes)"
            value={formData.preparationTime}
            onChange={(e) => setFormData({ ...formData, preparationTime: e.target.value })}
          />
          <input
            type="url"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          />
          <div className="form-buttons">
            <button type="submit">{editingItem ? 'Update' : 'Create'}</button>
            <button type="button" onClick={handleCancel}>Cancel</button>
          </div>
        </form>
      )}

      {loading && <div className="loading">Loading...</div>}

      <div className="menu-grid">
        {menuItems.map(item => (
          <div key={item._id} className="menu-card">
            {item.imageUrl && <img src={item.imageUrl} alt={item.name} />}
            <h3>{item.name}</h3>
            <p className="category">{item.category}</p>
            <p className="price">${item.price.toFixed(2)}</p>
            <p className="description">{item.description}</p>
            <p className="prep-time">⏱ {item.preparationTime} mins</p>
            <div className={`availability ${item.isAvailable ? 'available' : 'unavailable'}`}>
              {item.isAvailable ? '✓ Available' : '✗ Unavailable'}
            </div>
            <div className="card-actions">
              <button onClick={() => toggleAvailability(item._id, item.isAvailable)}>
                Toggle
              </button>
              <button onClick={() => handleEdit(item)}>Edit</button>
              <button onClick={() => deleteItem(item._id)} className="delete-btn">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {!loading && menuItems.length === 0 && (
        <div className="no-items">No menu items found</div>
      )}
    </div>
  );
}

export default MenuManagement;
