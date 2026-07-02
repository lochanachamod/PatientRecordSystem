require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// ✅ Serve static files correctly
app.use(express.static(path.join(__dirname, 'public')));

// ✅ MongoDB connection
mongoose.connect(
  process.env.MONGODB_URI,
  { useNewUrlParser: true, useUnifiedTopology: true }
).then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// ✅ Patient routes
const patientRoutes = require('./routes/patients');
app.use('/api/patients', patientRoutes);

// ✅ Fix for GET /
app.get('/', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'public', 'insert.html'));
});

// ✅ Start server
app.listen(3000, () => {
  console.log('🌐 Server running at http://localhost:3000');
});
