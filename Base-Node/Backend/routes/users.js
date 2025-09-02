const express = require('express');
const router = express.Router();
const mariadb = require('mariadb');
const { auth, checkRole } = require('../middleware/auth');

// Database connection pool
const pool = mariadb.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 5
});

// Get current user profile
router.get('/profile', auth, async (req, res) => {
    try {
        const conn = await pool.getConnection();
        const users = await conn.query('SELECT id, full_name, email, phone, role, avatar FROM users WHERE id = ?', [req.user.id]);
        conn.release();

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(users[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update user profile (only for the logged-in user)
router.put('/profile', auth, async (req, res) => {
    try {
        const { full_name, phone } = req.body;
        
        // Validate input
        if (full_name && !/^[a-zA-Z\s]*$/.test(full_name)) {
            return res.status(400).json({ message: 'Name should only contain letters and spaces' });
        }
        
        if (phone && !/^\d{10,11}$/.test(phone)) {
            return res.status(400).json({ message: 'Phone should only contain numbers (10-11 digits)' });
        }

        const conn = await pool.getConnection();
        await conn.query(
            'UPDATE users SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone) WHERE id = ?',
            [full_name, phone, req.user.id]
        );
        conn.release();

        res.json({ message: 'Profile updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all users (admin only)
router.get('/', auth, checkRole(['admin']), async (req, res) => {
    try {
        const conn = await pool.getConnection();
        const users = await conn.query('SELECT id, full_name, email, phone, role, avatar FROM users');
        conn.release();

        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update user role (admin only)
router.put('/:id/role', auth, checkRole(['admin']), async (req, res) => {
    try {
        const { role } = req.body;
        const userId = req.params.id;

        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({ message: 'Invalid role' });
        }

        const conn = await pool.getConnection();
        await conn.query('UPDATE users SET role = ? WHERE id = ?', [role, userId]);
        conn.release();

        res.json({ message: 'User role updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router; 