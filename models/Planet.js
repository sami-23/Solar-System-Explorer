const mongoose = require('mongoose');

const planetSchema = new mongoose.Schema({
  name: String,
  detail: String,
  orbitRadius: Number,
  orbitPeriod: Number,
});

module.exports = mongoose.model('Planet', planetSchema);