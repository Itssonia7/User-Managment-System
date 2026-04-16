const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/auth');

require('dotenv').config();

const app = express();

// Middleware (The "Why")
app.use(cors()); // Allows your React frontend to talk to this server
app.use(express.json()); // Allows the server to read JSON data from requests
app.use('/api/auth', authRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Makes images accessible via URL
app.use('/uploads', express.static('uploads'));

// Import Database Connection
const db = require('./db');

// Basic Test Route
app.get('/', (req, res) => {
  res.send("PS2 Profile Management Server is Running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});