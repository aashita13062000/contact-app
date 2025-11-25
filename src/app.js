require('dotenv').config();
const express = require('express');
const { sequelize } = require('../models');
const contactsRouter = require('./routes/contacts');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json());

// Routes
app.use('/api/contacts', contactsRouter);

// Healthcheck
app.get('/', (req, res) => res.json({ ok: true }));

// Error middleware
app.use(errorHandler);

// Database connection
sequelize.authenticate()
  .then(() => console.log('Database connected'))
  .catch(err => console.error('DB connection error:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
