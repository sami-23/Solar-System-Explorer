const express = require('express');
const planetRoutes = require('./routes/planetRoutes');
const app = express();

app.use('/api/planets', planetRoutes);

module.exports = app;