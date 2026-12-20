const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const itemRoutes = require('./routes/itemRoutes');

const app = express();

// Middleware
app.use(cors()); // Allows requests from any origin/port
app.use(express.json()); // Parses incoming JSON bodies

// Health Check Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// API Routes
app.use('/api/items', itemRoutes);

// Database Connection & Server Startup
const PORT = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

if (!mongoUri) {
  console.error('❌ Database connection failed: MONGODB_URI is not configured in backend/.env or the environment.');
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  });
