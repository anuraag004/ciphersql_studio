require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { pool, connectDB } = require('./config/db');
const assignmentRoutes = require('./routes/assignmentRoutes');
const queryRoutes = require('./routes/queryRoutes');
const hintRoutes = require('./routes/hintRoutes');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/assignments', assignmentRoutes);
app.use('/api/queries', queryRoutes);
app.use('/api/hints', hintRoutes);

// Database Connections
connectDB();
pool.connect().then(() => console.log('PostgreSQL Connected')).catch(err => console.error('PG Error', err));

app.get('/', (req, res) => {
  res.send('CipherSQLStudio Backend API');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});