const { Pool } = require('pg');
const mongoose = require('mongoose');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    // process.exit(1); // Don't crash if mongo missing in dev
  }
};

module.exports = { pool, connectDB };