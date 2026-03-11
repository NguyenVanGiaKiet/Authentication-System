const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

// Public endpoint
router.get('/public', (req, res) => {
  res.json({
    success: true,
    message: 'This is a public endpoint - no authentication required',
    data: {
      timestamp: new Date().toISOString(),
      server: 'Authentication System API'
    }
  });
});

// Protected endpoint (any authenticated user)
router.get('/user', auth, (req, res) => {
  res.json({
    success: true,
    message: 'This is a protected endpoint - authentication required',
    data: {
      user: {
        id: req.user.id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role
      },
      timestamp: new Date().toISOString()
    }
  });
});

// Admin only endpoint
router.get('/admin', adminAuth, (req, res) => {
  res.json({
    success: true,
    message: 'This is an admin-only endpoint - admin privileges required',
    data: {
      admin: {
        id: req.user.id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role
      },
      timestamp: new Date().toISOString(),
      serverInfo: {
        nodeVersion: process.version,
        platform: process.platform,
        uptime: process.uptime()
      }
    }
  });
});

// User data endpoint with role-based response
router.get('/dashboard', auth, (req, res) => {
  const responseData = {
    success: true,
    message: 'Welcome to your dashboard',
    data: {
      user: {
        id: req.user.id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role
      },
      features: []
    }
  };

  // Add features based on user role
  if (req.user.role === 'admin') {
    responseData.data.features = [
      'User Management',
      'System Statistics',
      'Admin Settings',
      'User Analytics',
      'System Logs'
    ];
  } else {
    responseData.data.features = [
      'Profile Management',
      'Basic Settings',
      'User Dashboard'
    ];
  }

  res.json(responseData);
});

module.exports = router;
