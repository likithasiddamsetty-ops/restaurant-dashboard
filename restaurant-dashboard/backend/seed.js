const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected for seeding'))
  .catch(err => console.error('MongoDB connection error:', err));

const menuItems = [
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with Caesar dressing',
    category: 'Appetizer',
    price: 8.99,
    ingredients: ['lettuce', 'parmesan', 'croutons', 'Caesar dressing'],
    isAvailable: true,
    preparationTime: 10,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Chicken Wings',
    description: 'Crispy chicken wings with buffalo sauce',
    category: 'Appetizer',
    price: 12.99,
    ingredients: ['chicken', 'buffalo sauce', 'celery'],
    isAvailable: true,
    preparationTime: 15,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with vegetables',
    category: 'Main Course',
    price: 24.99,
    ingredients: ['salmon', 'vegetables', 'lemon', 'herbs'],
    isAvailable: true,
    preparationTime: 25,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Beef Burger',
    description: 'Juicy beef burger with cheese and fries',
    category: 'Main Course',
    price: 15.99,
    ingredients: ['beef patty', 'cheese', 'lettuce', 'tomato', 'bun'],
    isAvailable: true,
    preparationTime: 20,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato and mozzarella',
    category: 'Main Course',
    price: 14.99,
    ingredients: ['dough', 'tomato sauce', 'mozzarella', 'basil'],
    isAvailable: true,
    preparationTime: 18,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Pasta Carbonara',
    description: 'Creamy pasta with bacon and parmesan',
    category: 'Main Course',
    price: 16.99,
    ingredients: ['pasta', 'bacon', 'eggs', 'parmesan', 'black pepper'],
    isAvailable: true,
    preparationTime: 15,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with ganache',
    category: 'Dessert',
    price: 7.99,
    ingredients: ['chocolate', 'flour', 'eggs', 'sugar', 'butter'],
    isAvailable: true,
    preparationTime: 5,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Cheesecake',
    description: 'New York style cheesecake',
    category: 'Dessert',
    price: 8.99,
    ingredients: ['cream cheese', 'graham crackers', 'sugar', 'vanilla'],
    isAvailable: true,
    preparationTime: 5,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Ice Cream Sundae',
    description: 'Vanilla ice cream with chocolate sauce',
    category: 'Dessert',
    price: 6.99,
    ingredients: ['ice cream', 'chocolate sauce', 'whipped cream', 'cherry'],
    isAvailable: true,
    preparationTime: 3,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Coca Cola',
    description: 'Cold Coca Cola',
    category: 'Beverage',
    price: 2.99,
    ingredients: ['carbonated water', 'sugar'],
    isAvailable: true,
    preparationTime: 1,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Orange Juice',
    description: 'Freshly squeezed orange juice',
    category: 'Beverage',
    price: 4.99,
    ingredients: ['oranges'],
    isAvailable: true,
    preparationTime: 2,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Coffee',
    description: 'Hot freshly brewed coffee',
    category: 'Beverage',
    price: 3.99,
    ingredients: ['coffee beans', 'water'],
    isAvailable: true,
    preparationTime: 3,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Iced Tea',
    description: 'Refreshing iced tea with lemon',
    category: 'Beverage',
    price: 3.49,
    ingredients: ['tea', 'ice', 'lemon', 'sugar'],
    isAvailable: true,
    preparationTime: 2,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Spring Rolls',
    description: 'Crispy vegetable spring rolls',
    category: 'Appetizer',
    price: 7.99,
    ingredients: ['vegetables', 'wrapper', 'soy sauce'],
    isAvailable: false,
    preparationTime: 12,
    imageUrl: 'https://via.placeholder.com/150'
  },
  {
    name: 'Tiramisu',
    description: 'Italian coffee-flavored dessert',
    category: 'Dessert',
    price: 9.99,
    ingredients: ['mascarpone', 'ladyfingers', 'coffee', 'cocoa'],
    isAvailable: true,
    preparationTime: 5,
    imageUrl: 'https://via.placeholder.com/150'
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing data
    await MenuItem.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing data');

    // Insert menu items
    const createdItems = await MenuItem.insertMany(menuItems);
    console.log(`Inserted ${createdItems.length} menu items`);

    // Create sample orders
    const sampleOrders = [
      {
        orderNumber: 'ORD' + Date.now(),
        items: [
          { menuItem: createdItems[0]._id, quantity: 2, price: createdItems[0].price },
          { menuItem: createdItems[3]._id, quantity: 1, price: createdItems[3].price }
        ],
        totalAmount: createdItems[0].price * 2 + createdItems[3].price,
        status: 'Pending',
        customerName: 'John Doe',
        tableNumber: 5
      },
      {
        orderNumber: 'ORD' + (Date.now() + 1),
        items: [
          { menuItem: createdItems[2]._id, quantity: 1, price: createdItems[2].price }
        ],
        totalAmount: createdItems[2].price,
        status: 'Preparing',
        customerName: 'Jane Smith',
        tableNumber: 3
      },
      {
        orderNumber: 'ORD' + (Date.now() + 2),
        items: [
          { menuItem: createdItems[4]._id, quantity: 2, price: createdItems[4].price },
          { menuItem: createdItems[9]._id, quantity: 2, price: createdItems[9].price }
        ],
        totalAmount: createdItems[4].price * 2 + createdItems[9].price * 2,
        status: 'Ready',
        customerName: 'Bob Johnson',
        tableNumber: 7
      },
      {
        orderNumber: 'ORD' + (Date.now() + 3),
        items: [
          { menuItem: createdItems[1]._id, quantity: 1, price: createdItems[1].price },
          { menuItem: createdItems[6]._id, quantity: 1, price: createdItems[6].price }
        ],
        totalAmount: createdItems[1].price + createdItems[6].price,
        status: 'Delivered',
        customerName: 'Alice Brown',
        tableNumber: 2
      },
      {
        orderNumber: 'ORD' + (Date.now() + 4),
        items: [
          { menuItem: createdItems[5]._id, quantity: 3, price: createdItems[5].price }
        ],
        totalAmount: createdItems[5].price * 3,
        status: 'Pending',
        customerName: 'Charlie Wilson',
        tableNumber: 10
      }
    ];

    const createdOrders = await Order.insertMany(sampleOrders);
    console.log(`Inserted ${createdOrders.length} sample orders`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
