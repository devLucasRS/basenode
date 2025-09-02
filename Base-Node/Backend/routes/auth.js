const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const mariadb = require('mariadb');
const multer = require('multer');
const path = require('path');
const { auth } = require('../middleware/auth'); // Corrigido para usar desestruturação

// Configure multer for avatar upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/avatars');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5000000 }, // 5MB limit
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

// Check file type
function checkFileType(file, cb) {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Images Only!');
    }
}

// Database connection pool
const pool = mariadb.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 5
});

// Validation middleware
const registerValidation = [
    body('full_name')
        .trim()
        .isLength({ min: 3 })
        .matches(/^[a-zA-Z\s]*$/)
        .withMessage('Name should only contain letters and spaces'),
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please enter a valid email'),
    body('phone')
        .matches(/^[0-9]+$/)
        .isLength({ min: 10, max: 11 })
        .withMessage('Phone should only contain numbers (10-11 digits)'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords do not match');
            }
            return true;
        })
];

// Register route
router.post('/register', upload.single('avatar'), registerValidation, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { full_name, email, phone, password } = req.body;
        const avatar = req.file ? req.file.path : null;

        // Check if user already exists
        const conn = await pool.getConnection();
        const existingUser = await conn.query('SELECT * FROM users WHERE email = ?', [email]);
        
        if (existingUser.length > 0) {
            conn.release();
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert new user
        await conn.query(
            'INSERT INTO users (avatar, full_name, email, phone, password) VALUES (?, ?, ?, ?, ?)',
            [avatar, full_name, email, phone, hashedPassword]
        );

        conn.release();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Get user from database
        const conn = await pool.getConnection();
        const users = await conn.query('SELECT * FROM users WHERE email = ?', [email]);
        conn.release();

        if (users.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const user = users[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Create JWT token
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '12h' } // Alterado de '1m' para '12h' para produção
        );

        res.json({
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
                avatar: user.avatar
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Verify token route
router.get('/verify', auth, async (req, res) => {
    try {
        // Se chegou até aqui, o token é válido
        res.json({ 
            valid: true, 
            user: {
                id: req.user.id,
                role: req.user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(401).json({ message: 'Invalid token' });
    }
});

module.exports = router; 