const express = require('express');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const logger = require('./config/logger');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;

// Middleware
app.use(express.json());

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'healthy', service: 'auth-service' });
});

app.use('/auth', authRoutes);
app.use('/users', userRoutes);

// Error handler
app.use((err, req, res, next) => {
    logger.error(err.message, { stack: err.stack });
    res.status(err.statusCode || 500).json({
        success: false,
        error: err.message || 'Internal server error'
    });
});

app.listen(PORT, () => {
    logger.info(`🔐 Auth Service running on port ${PORT}`);
});

module.exports = app;
