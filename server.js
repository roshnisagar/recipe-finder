require('dotenv').config(); 
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Import the recipes router
const recipesRouter = require('./routes/recipes');

// ✅ Use the router for /api/recipes
app.use('/api/recipes', recipesRouter);

// Test route
app.get('/', (req, res) => {
  res.send('Recipe Finder Backend is running!');
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
