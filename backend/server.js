const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

// Initialize app
const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/food_delivery', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        service: 'Food Delivery API',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    });
});

// Restaurant endpoints
app.get('/api/restaurants', (req, res) => {
    // Sample restaurant data
    const restaurants = [
        {
            id: '1',
            name: 'Italian Bistro',
            cuisine: 'Italian',
            rating: 4.5,
            deliveryTime: '20-30 min',
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
            location: 'Downtown',
            minOrder: 15.00,
            featured: true
        },
        {
            id: '2',
            name: 'Sushi Master',
            cuisine: 'Japanese',
            rating: 4.7,
            deliveryTime: '30-40 min',
            image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351',
            location: 'Westside',
            minOrder: 20.00,
            featured: true
        },
        {
            id: '3',
            name: 'Burger Palace',
            cuisine: 'American',
            rating: 4.3,
            deliveryTime: '15-25 min',
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
            location: 'Northside',
            minOrder: 10.00,
            featured: false
        }
    ];
    
    res.status(200).json({
        success: true,
        count: restaurants.length,
        data: restaurants
    });
});

app.get('/api/restaurants/:id/menu', (req, res) => {
    const restaurantId = req.params.id;
    const menus = {
        '1': [
            { id: '101', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella and basil', price: 12.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca' },
            { id: '102', name: 'Pasta Carbonara', description: 'Creamy pasta with pancetta and egg', price: 14.99, category: 'Pasta', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601' },
            { id: '103', name: 'Tiramisu', description: 'Classic Italian dessert', price: 6.99, category: 'Dessert', image: 'https://images.unsplash.com/photo-1571877227200-0c3a0158d3c1' }
        ],
        '2': [
            { id: '201', name: 'Salmon Sushi Set', description: '10-piece salmon sushi set', price: 22.99, category: 'Sushi', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351' },
            { id: '202', name: 'Tempura Shrimp', description: 'Crispy tempura shrimp with dipping sauce', price: 16.99, category: 'Appetizer', image: 'https://images.unsplash.com/photo-1563379091339-03246963d9d6' },
            { id: '203', name: 'Miso Soup', description: 'Traditional Japanese soup', price: 3.99, category: 'Soup', image: 'https://images.unsplash.com/photo-1547592180-85f173990554' }
        ]
    };
    
    if (menus[restaurantId]) {
        res.status(200).json({
            success: true,
            restaurantId: restaurantId,
            menu: menus[restaurantId]
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Restaurant not found'
        });
    }
});

// User authentication endpoints
app.post('/api/auth/register', (req, res) => {
    // Registration logic would go here
    res.status(201).json({
        success: true,
        message: 'User registration endpoint',
        note: 'Implement with bcryptjs for password hashing'
    });
});

app.post('/api/auth/login', (req, res) => {
    // Login logic would go here
    res.status(200).json({
        success: true,
        message: 'User login endpoint',
        token: 'jwt-token-placeholder',
        user: {
            id: 'user123',
            name: 'John Doe',
            email: 'john@example.com'
        }
    });
});

// Order endpoints
app.post('/api/orders', (req, res) => {
    const { items, total, restaurantId } = req.body;
    
    res.status(201).json({
        success: true,
        message: 'Order placed successfully',
        orderId: 'ORD_' + Date.now(),
        items: items,
        total: total,
        estimatedDelivery: '30-45 minutes',
        status: 'preparing'
    });
});

// Admin endpoints
app.get('/api/admin/orders', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Admin orders endpoint - requires authentication',
        orders: []
    });
});

// Error handling middleware
app.use((req, res, next) => {
    const error = new Error('Not Found');
    error.status = 404;
    next(error);
});

app.use((error, req, res, next) => {
    res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Internal Server Error',
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Health: http://localhost:${PORT}/api/health`);
    console.log(`🍽️  Restaurants: http://localhost:${PORT}/api/restaurants`);
    console.log(`👤 API Docs: http://localhost:${PORT}/api-docs`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('Process terminated');
    });
});

module.exports = app;