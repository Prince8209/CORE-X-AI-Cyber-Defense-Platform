const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const authMiddleware = require('./middleware/auth.middleware');
const rateLimitMiddleware = require('./middleware/rate-limit.middleware');

const router = express.Router();

// Apply rate limiting to all routes
router.use(rateLimitMiddleware);

// Public routes (no authentication required)
router.use('/auth', createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL || 'http://localhost:8081',
    changeOrigin: true,
    pathRewrite: { '^/api/auth': '' }
}));

// Protected routes (authentication required)
router.use('/threats', authMiddleware, createProxyMiddleware({
    target: process.env.THREAT_SERVICE_URL || 'http://localhost:8083',
    changeOrigin: true,
    pathRewrite: { '^/api/threats': '' }
}));

router.use('/incidents', authMiddleware, createProxyMiddleware({
    target: process.env.INCIDENT_SERVICE_URL || 'http://localhost:8084',
    changeOrigin: true,
    pathRewrite: { '^/api/incidents': '' }
}));

router.use('/compliance', authMiddleware, createProxyMiddleware({
    target: process.env.COMPLIANCE_SERVICE_URL || 'http://localhost:8085',
    changeOrigin: true,
    pathRewrite: { '^/api/compliance': '' }
}));

router.use('/analytics', authMiddleware, createProxyMiddleware({
    target: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:8086',
    changeOrigin: true,
    pathRewrite: { '^/api/analytics': '' }
}));

module.exports = router;
