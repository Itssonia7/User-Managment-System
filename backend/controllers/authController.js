const db = require('../db');
const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user by email
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = users[0];

        // 2. Compare Passwords (Plain-text vs Hashed in DB)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // 3. Generate JWT Token
        const token = jwt.sign(
            { id: user.id, email: user.email }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' } // Token expires in 1 hour for security
        );

        res.status(200).json({
            message: "Login successful!",
            token: token,
            user: { id: user.id, name: user.name, email: user.email }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error during login" });
    }
};

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, phone, address } = req.body;
        const profilePicPath = req.file ? req.file.path : null; // Get path from Multer

        // 1. Check if user already exists
        const [existingUser] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // 2. Hash Password (10 is the 'salt rounds'—the complexity)
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Save to MySQL [cite: 14, 17]
        const sql = 'INSERT INTO users (name, email, password, phone, address, profile_pic) VALUES (?, ?, ?, ?, ?, ?)';
        await db.execute(sql, [name, email, hashedPassword, phone, address, profilePicPath]);

        res.status(201).json({ message: "User registered successfully!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error during registration" });
    }
};

exports.getProfile = async (req, res) => {
    try {
        const [users] = await db.execute('SELECT id, name, email, phone, address, profile_pic FROM users WHERE id = ?', [req.user.id]);
        res.status(200).json(users[0]);
    } catch (error) {
        res.status(500).json({ message: "Error fetching profile" });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { name, phone, address } = req.body;
        
        // We get the ID from the token (req.user.id) provided by our middleware
        await db.execute(
            'UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?',
            [name, phone, address, req.user.id]
        );

        res.status(200).json({ message: "Profile updated successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Error updating profile" });
    }
};