const db = require('../db');
const bcrypt = require('bcrypt');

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