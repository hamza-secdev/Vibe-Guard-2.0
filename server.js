require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const chatRoutes = require('./routes/chat');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));   // also serve other static files

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'scan.html'));
});

app.use('/api', chatRoutes);

const PORT = process.env.PORT || 5000;
if (process.env.VERCEL) {
  module.exports = app;
} else {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}