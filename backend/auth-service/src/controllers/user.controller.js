const db = require('../config/database');

class UserController {
    // Get current user profile
    async getProfile(req, res, next) {
        try {
            const result = await db.query(
                `SELECT id, email, first_name, last_name, phone, mfa_enabled, created_at
         FROM users WHERE id = $1`,
                [req.user.id]
            );

            res.json({
                success: true,
                data: { user: result.rows[0] }
            });
        } catch (error) {
            next(error);
        }
    }

    // Update profile
    async updateProfile(req, res, next) {
        try {
            const { firstName, lastName, phone } = req.body;

            const result = await db.query(
                `UPDATE users 
         SET first_name = $1, last_name = $2, phone = $3, updated_at = NOW()
         WHERE id = $4
         RETURNING id, email, first_name, last_name, phone`,
                [firstName, lastName, phone, req.user.id]
            );

            res.json({
                success: true,
                data: { user: result.rows[0] }
            });
        } catch (error) {
            next(error);
        }
    }

    // Change password
    async changePassword(req, res, next) {
        try {
            const { currentPassword, newPassword } = req.body;

            // Verify current password and update
            // Implementation here

            res.json({
                success: true,
                message: 'Password changed successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    // Get all users (admin only)
    async getAllUsers(req, res, next) {
        try {
            const result = await db.query(
                `SELECT id, email, first_name, last_name, is_active, created_at
         FROM users WHERE deleted_at IS NULL
         ORDER BY created_at DESC`
            );

            res.json({
                success: true,
                data: { users: result.rows }
            });
        } catch (error) {
            next(error);
        }
    }

    // Get user by ID
    async getUserById(req, res, next) {
        try {
            const { id } = req.params;

            const result = await db.query(
                `SELECT id, email, first_name, last_name, phone, is_active, created_at
         FROM users WHERE id = $1 AND deleted_at IS NULL`,
                [id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'User not found'
                });
            }

            res.json({
                success: true,
                data: { user: result.rows[0] }
            });
        } catch (error) {
            next(error);
        }
    }

    // Update user
    async updateUser(req, res, next) {
        try {
            const { id } = req.params;
            const { firstName, lastName, phone, isActive } = req.body;

            const result = await db.query(
                `UPDATE users 
         SET first_name = $1, last_name = $2, phone = $3, is_active = $4, updated_at = NOW()
         WHERE id = $5 AND deleted_at IS NULL
         RETURNING id, email, first_name, last_name, phone, is_active`,
                [firstName, lastName, phone, isActive, id]
            );

            res.json({
                success: true,
                data: { user: result.rows[0] }
            });
        } catch (error) {
            next(error);
        }
    }

    // Delete user (soft delete)
    async deleteUser(req, res, next) {
        try {
            const { id } = req.params;

            await db.query(
                'UPDATE users SET deleted_at = NOW() WHERE id = $1',
                [id]
            );

            res.json({
                success: true,
                message: 'User deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();
