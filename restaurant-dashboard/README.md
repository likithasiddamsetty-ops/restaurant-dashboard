# Restaurant Admin Dashboard

A full-stack restaurant management application built with React, Node.js, Express, and MongoDB.

## 🚀 Features Implemented

### Backend (Node.js + Express + MongoDB)
- ✅ RESTful API design with proper HTTP methods
- ✅ MongoDB schemas with validation
- ✅ Text indexing for efficient search
- ✅ Filtering and pagination
- ✅ Error handling and validation
- ✅ CORS enabled for frontend communication

### Frontend (React)
- ✅ Menu Management page with CRUD operations
- ✅ Orders Dashboard with status management
- ✅ Search with debouncing (300ms delay)
- ✅ Filtering by category and status
- ✅ Optimistic UI updates
- ✅ Custom useDebounce hook
- ✅ Responsive design
- ✅ Loading states and error handling

### Technical Challenges Completed
1. **Search with Debouncing**: Custom `useDebounce` hook minimizes API calls
2. **Optimistic UI Updates**: Immediate feedback with rollback on failure
3. **MongoDB Text Indexing**: Efficient search through menu items

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd restaurant-dashboard
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

## 🚦 Running the Application

### Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### Start Backend Server
```bash
cd backend
npm run dev
```
Server will run on `http://localhost:5000`

### Seed Database (Optional but Recommended)
```bash
cd backend
npm run seed
```
This populates the database with 15 sample menu items and 5 sample orders.

### Start Frontend
```bash
cd frontend
npm start
```
Application will open at `http://localhost:3000`

## 📡 API Endpoints

### Menu Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | Get all menu items (supports filters) |
| GET | `/api/menu/search?q=query` | Search menu items |
| GET | `/api/menu/:id` | Get single menu item |
| POST | `/api/menu` | Create new menu item |
| PUT | `/api/menu/:id` | Update menu item |
| DELETE | `/api/menu/:id` | Delete menu item |
| PATCH | `/api/menu/:id/availability` | Toggle availability |

**Query Parameters for GET /api/menu:**
- `category`: Filter by category (Appetizer, Main Course, Dessert, Beverage)
- `isAvailable`: Filter by availability (true/false)
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter

**Example Request:**
```bash
# Get all appetizers
GET http://localhost:5000/api/menu?category=Appetizer

# Search for items
GET http://localhost:5000/api/menu/search?q=chicken

# Create menu item
POST http://localhost:5000/api/menu
Content-Type: application/json

{
  "name": "Caesar Salad",
  "description": "Fresh romaine with Caesar dressing",
  "category": "Appetizer",
  "price": 8.99,
  "ingredients": ["lettuce", "parmesan", "croutons"],
  "preparationTime": 10,
  "imageUrl": "https://example.com/image.jpg"
}
```

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get all orders (with pagination) |
| GET | `/api/orders/:id` | Get single order |
| POST | `/api/orders` | Create new order |
| PATCH | `/api/orders/:id/status` | Update order status |

**Query Parameters for GET /api/orders:**
- `status`: Filter by status (Pending, Preparing, Ready, Delivered, Cancelled)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Example Request:**
```bash
# Get pending orders
GET http://localhost:5000/api/orders?status=Pending

# Create order
POST http://localhost:5000/api/orders
Content-Type: application/json

{
  "items": [
    {
      "menuItem": "64f5a1b2c3d4e5f6a7b8c9d0",
      "quantity": 2,
      "price": 15.99
    }
  ],
  "totalAmount": 31.98,
  "customerName": "John Doe",
  "tableNumber": 5
}

# Update order status
PATCH http://localhost:5000/api/orders/64f5a1b2c3d4e5f6a7b8c9d0/status
Content-Type: application/json

{
  "status": "Preparing"
}
```

## 🏗️ Project Structure

```
restaurant-dashboard/
├── backend/
│   ├── models/
│   │   ├── MenuItem.js       # Menu item schema
│   │   └── Order.js          # Order schema
│   ├── routes/
│   │   ├── menu.js           # Menu API routes
│   │   └── orders.js         # Orders API routes
│   ├── .env                  # Environment variables
│   ├── server.js             # Express server setup
│   ├── seed.js               # Database seed script
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── MenuManagement.js      # Menu CRUD component
    │   │   ├── MenuManagement.css
    │   │   ├── OrdersDashboard.js     # Orders display component
    │   │   └── OrdersDashboard.css
    │   ├── hooks/
    │   │   └── useDebounce.js         # Custom debounce hook
    │   ├── App.js                     # Main app with routing
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🎯 Key Features Explained

### 1. Debounced Search
The search functionality waits 300ms after the user stops typing before making an API call:
```javascript
// useDebounce hook
const debouncedSearch = useDebounce(searchTerm, 300);
```

### 2. Optimistic UI Updates
When toggling availability, the UI updates immediately. If the API call fails, it reverts:
```javascript
// Update UI first
setMenuItems(items =>
  items.map(item =>
    item._id === id ? { ...item, isAvailable: !currentStatus } : item
  )
);

// Then make API call
try {
  await axios.patch(`/api/menu/${id}/availability`);
} catch (error) {
  // Rollback on failure
  setMenuItems(items =>
    items.map(item =>
      item._id === id ? { ...item, isAvailable: currentStatus } : item
    )
  );
}
```

### 3. MongoDB Text Search
Menu items are indexed for efficient full-text search:
```javascript
menuItemSchema.index({ name: 'text', ingredients: 'text' });
```

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant
NODE_ENV=development
```

For production deployment:
```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/restaurant
NODE_ENV=production
```

## 🚀 Deployment

### Backend (Render)
1. Create account on render.com
2. Create new Web Service
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### Frontend (Netlify)
1. Create account on netlify.com
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Add environment variable: `REACT_APP_API_URL=<your-backend-url>`
6. Deploy

### Database (MongoDB Atlas)
1. Create account on mongodb.com/cloud/atlas
2. Create free cluster
3. Whitelist IPs (0.0.0.0/0 for development)
4. Create database user
5. Get connection string and update backend .env

## 🧪 Testing

### Test API Endpoints
You can use Postman, Insomnia, or curl to test the endpoints:

```bash
# Health check
curl http://localhost:5000/

# Get all menu items
curl http://localhost:5000/api/menu

# Search menu
curl http://localhost:5000/api/menu/search?q=chicken

# Get orders
curl http://localhost:5000/api/orders
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod --version`
- Check connection string in .env file
- Verify MongoDB is listening on port 27017

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### CORS Errors
- Ensure backend has `cors()` middleware enabled
- Check frontend proxy setting in package.json

## 📝 Challenges Faced & Solutions

1. **Challenge**: Implementing efficient search without overloading the server
   - **Solution**: Implemented debouncing with custom React hook to delay API calls by 300ms

2. **Challenge**: Maintaining UI responsiveness during API operations
   - **Solution**: Implemented optimistic updates with rollback mechanism on failure

3. **Challenge**: Structuring MongoDB queries for complex filtering
   - **Solution**: Used MongoDB's text indexing and aggregation pipeline features

## 🎓 Learning Outcomes

This project demonstrates:
- RESTful API design principles
- React hooks (useState, useEffect, custom hooks)
- MongoDB schema design and querying
- Asynchronous JavaScript and error handling
- Responsive UI design
- Full-stack integration

## 📜 License

ISC

## 👤 Author

Your Name - EATOES Technical Assessment

---

**Note**: This project was built as part of the EATOES internship technical assessment to demonstrate full-stack development skills with React, Node.js, Express, and MongoDB.
