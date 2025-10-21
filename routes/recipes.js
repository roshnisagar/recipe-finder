const express = require('express');
const router = express.Router();
const axios = require('axios');

const API_KEY = process.env.SPOONACULAR_KEY; // from .env
const BASE_URL = 'https://api.spoonacular.com/recipes';

// Route to search recipes
router.get('/', async (req, res) => {
  const { q } = req.query; // search term
  if (!q) return res.status(400).json({ error: 'Please provide a search term' });

  try {
    const response = await axios.get(`${BASE_URL}/complexSearch`, {
      params: {
        apiKey: API_KEY,
        query: q,
        addRecipeInformation: true,
        number: 10 // number of recipes
      }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
