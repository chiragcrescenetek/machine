const express = require('express');
const cors = require('cors');
require('dotenv').config();

const companiesRoutes = require('./routes/companiesRoutes');
const itemsRoutes = require('./routes/itemsRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/companies', companiesRoutes);
app.use('/api/items', itemsRoutes);

// Health Check
app.get('/', (req, res) => {
  res.send('MachineApp API is running');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
