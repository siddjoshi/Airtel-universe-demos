const express = require('express');
const coverageRoutes = require('./routes/coverageRoutes');
const planRoutes = require('./routes/planRoutes');

const app = express();

// Middleware
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Airtel Coverage Service',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API Documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'Airtel 5G/4G Coverage Service API',
    version: '1.0.0',
    description: 'Provides network coverage information and personalized recharge plan recommendations',
    endpoints: {
      coverage: {
        'GET /api/coverage': 'Get full coverage information for a location',
        'GET /api/coverage/5g': 'Check 5G availability for a location',
        'GET /api/coverage/4g': 'Check 4G availability for a location',
        'GET /api/coverage/locations': 'Get list of supported locations'
      },
      plans: {
        'GET /api/plans': 'Get all available recharge plans',
        'GET /api/plans/recommend': 'Get personalized plan recommendations based on location',
        'GET /api/plans/network/:networkType': 'Get plans by network type (5g, 4g, boosters)',
        'GET /api/plans/:planId': 'Get a specific plan by ID'
      }
    },
    queryParameters: {
      pinCode: 'Indian 6-digit pin code (e.g., 110001)',
      lat: 'Latitude coordinate',
      lng: 'Longitude coordinate'
    },
    examples: {
      coverageByPinCode: '/api/coverage?pinCode=110001',
      coverageByCoordinates: '/api/coverage?lat=28.6315&lng=77.2167',
      check5G: '/api/coverage/5g?pinCode=110001',
      recommendPlans: '/api/plans/recommend?pinCode=110001',
      get5GPlans: '/api/plans/network/5g'
    }
  });
});

// Routes
app.use('/api/coverage', coverageRoutes);
app.use('/api/plans', planRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    code: 'NOT_FOUND'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    code: 'INTERNAL_ERROR'
  });
});

module.exports = app;
