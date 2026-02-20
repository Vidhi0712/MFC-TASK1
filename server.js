const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware - Allows reading JSON data
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' MongoDB Connected'))
  .catch(err => console.log(' Error:', err));

// Import routes
const authRoutes = require('./routes/auth');
const candidateRoutes = require('./routes/candidate');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/candidates', candidateRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));