const express = require('express');
const index = express();

const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoutes');
require('dotenv').config();

// Connect to the database
connectDB();

// Middleware
index.use(express.json());

// Routes
index.use('/api/users', userRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
index.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
