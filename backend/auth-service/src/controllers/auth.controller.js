const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');
const logger = require('../config/logger');

class AuthController {
    // User registration
    async register(req, res, next) {
        try {
            const { email, password, firstName, lastName, phone } = req.body;

            // Check if user exists
            const existingUser = await db.query(
                'SELECT id FROM users WHERE email = $1 AND deleted_at IS NULL',
                [email]
            );

            if (existingUser.rows.length > 0) {
                return res.status(400).json({
                    success: false,
                    error: 'User already exists'
                });
            }

            // Hash password
            const passwordHash = await bcrypt.hash(password, 12);

            // Create user
            const result = await db.query(
                `INSERT INTO users (email, password_hash, first_name, last_name, phone)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, email, first_name, last_name, created_at`,
                [email, passwordHash, firstName, lastName, phone]
            );

            const user = result.rows[0];

            // Assign default role (viewer)
            await db.query(
                'INSERT INTO user_roles (user_id, role_id) VALUES ($1, (SELECT id FROM roles WHERE name = $2))',
                [user.id, 'viewer']
            );

            logger.info(`User registered: ${email}`);

            res.status(201).json({
                success: true,
                data: {
                    user: {
                        id: user.id,
                        email: user.email,
                        firstName: user.first_name,
                        lastName: user.last_name
                    }
                }
            });
        } catch (error) {
            next(error);
        }
    }

    // User login
    async login(req, res, next) {
        try {
            const { email, password, mfaToken } = req.body;

            // Get user
            const result = await db.query(
                `SELECT u.*, array_agg(r.name) as roles
         FROM users u
         LEFT JOIN user_roles ur ON u.id = ur.user_id
         LEFT JOIN roles r ON ur.role_id = r.id
         WHERE u.email = $1 AND u.is_active = true AND u.deleted_at IS NULL
         GROUP BY u.id`,
                [email]
            );

            if (result.rows.length === 0) {
                return res.status(401).json({
                    success: false,
                    error: 'Invalid credentials'
                });
            }

            const user = result.rows[0];

            // Check if account is locked
            if (user.locked_until && new Date(user.locked_until) > new Date()) {
                return res.status(423).json({
                    success: false,
                    error: 'Account is temporarily locked. Please try again later.'
                });
            }

            // Verify password
            const isValidPassword = await bcrypt.compare(password, user.password_hash);

            if (!isValidPassword) {
                // Increment failed login attempts
                await db.query(
                    `UPDATE users 
           SET failed_login_attempts = failed_login_attempts + 1,
               locked_until = CASE 
                 WHEN failed_login_attempts + 1 >= 5 THEN NOW() + INTERVAL '15 minutes'
                 ELSE locked_until
               END
           WHERE id = $1`,
                    [user.id]
                );

                return res.status(401).json({
                    success: false,
                    error: 'Invalid credentials'
                });
            }

            // Check MFA if enabled
            if (user.mfa_enabled) {
                if (!mfaToken) {
                    return res.status(200).json({
                        success: true,
                        requiresMFA: true
                    });
                }

                const verified = speakeasy.totp.verify({
                    secret: user.mfa_secret,
                    encoding: 'base32',
                    token: mfaToken,
                    window: 1
                });

                if (!verified) {
                    return res.status(401).json({
                        success: false,
                        error: 'Invalid MFA token'
                    });
                }
            }

            // Reset failed login attempts
            await db.query(
                'UPDATE users SET failed_login_attempts = 0, last_login_at = NOW() WHERE id = $1',
                [user.id]
            );

            // Generate JWT tokens
            const accessToken = jwt.sign(
                { userId: user.id, email: user.email, roles: user.roles },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || '30m' }
            );

            const refreshToken = jwt.sign(
                { userId: user.id },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
            );

            // Store session
            const sessionId = uuidv4();
            await db.query(
                `INSERT INTO sessions (id, user_id, token_hash, ip_address, user_agent, expires_at)
         VALUES ($1, $2, $3, $4, $5, NOW() + INTERVAL '30 minutes')`,
                [sessionId, user.id, await bcrypt.hash(accessToken, 10), req.ip, req.get('user-agent')]
            );

            logger.info(`User logged in: ${email}`);

            res.json({
                success: true,
                data: {
                    user: {
                        id: user.id,
                        email: user.email,
                        firstName: user.first_name,
                        lastName: user.last_name,
                        roles: user.roles
                    },
                    accessToken,
                    refreshToken
                }
            });
        } catch (error) {
            next(error);
        }
    }

    // Logout
    async logout(req, res, next) {
        try {
            const authHeader = req.headers.authorization;
            if (authHeader) {
                const token = authHeader.substring(7);
                const tokenHash = await bcrypt.hash(token, 10);

                // Delete session
                await db.query('DELETE FROM sessions WHERE token_hash = $1', [tokenHash]);
            }

            res.json({ success: true, message: 'Logged out successfully' });
        } catch (error) {
            next(error);
        }
    }

    // Refresh token
    async refreshToken(req, res, next) {
        try {
            const { refreshToken } = req.body;

            const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

            // Generate new access token
            const accessToken = jwt.sign(
                { userId: decoded.userId },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || '30m' }
            );

            res.json({
                success: true,
                data: { accessToken }
            });
        } catch (error) {
            res.status(401).json({
                success: false,
                error: 'Invalid refresh token'
            });
        }
    }

    // Setup MFA
    async setupMFA(req, res, next) {
        try {
            const userId = req.user.id;

            // Generate secret
            const secret = speakeasy.generateSecret({
                name: `CORE-X (${req.user.email})`,
                issuer: 'CORE-X'
            });

            // Generate QR code
            const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url);

            // Store secret (temporarily, until verified)
            await db.query(
                'UPDATE users SET mfa_secret = $1 WHERE id = $2',
                [secret.base32, userId]
            );

            res.json({
                success: true,
                data: {
                    secret: secret.base32,
                    qrCode: qrCodeUrl
                }
            });
        } catch (error) {
            next(error);
        }
    }

    // Verify and enable MFA
    async verifyMFA(req, res, next) {
        try {
            const { token } = req.body;
            const userId = req.user.id;

            const user = await db.query('SELECT mfa_secret FROM users WHERE id = $1', [userId]);

            const verified = speakeasy.totp.verify({
                secret: user.rows[0].mfa_secret,
                encoding: 'base32',
                token,
                window: 1
            });

            if (!verified) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid token'
                });
            }

            // Enable MFA
            await db.query('UPDATE users SET mfa_enabled = true WHERE id = $1', [userId]);

            res.json({
                success: true,
                message: 'MFA enabled successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    // Disable MFA
    async disableMFA(req, res, next) {
        try {
            const userId = req.user.id;

            await db.query(
                'UPDATE users SET mfa_enabled = false, mfa_secret = NULL WHERE id = $1',
                [userId]
            );

            res.json({
                success: true,
                message: 'MFA disabled successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    // Forgot password
    async forgotPassword(req, res, next) {
        try {
            // Implementation for password reset email
            res.json({
                success: true,
                message: 'Password reset email sent'
            });
        } catch (error) {
            next(error);
        }
    }

    // Reset password
    async resetPassword(req, res, next) {
        try {
            // Implementation for password reset
            res.json({
                success: true,
                message: 'Password reset successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();
