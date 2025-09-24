const express = require('express');
const Planet = require('../models/Planet');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const planets = await Planet.find();
    res.json(planets);
  } catch (err) {
    res.status(500).send(err);
  }
});

router.post('/', async (req, res) => {
  const { name, detail, orbitRadius, orbitPeriod } = req.body;
  const newPlanet = new Planet({ name, detail, orbitRadius, orbitPeriod });

  try {
    await newPlanet.save();
    res.status(201).json(newPlanet);
  } catch (err) {
    res.status(400).send(err);
  }
});

module.exports = router;