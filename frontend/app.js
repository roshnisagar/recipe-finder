const form = document.getElementById('searchForm');
const resultsDiv = document.getElementById('results');

const API_URL = 'http://localhost:4000/api/recipes';

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = document.getElementById('q').value.trim();
  if (!query) return;

  resultsDiv.innerHTML = 'Loading...';

  try {
    const res = await fetch(`${API_URL}?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    displayResults(data.results || []);
  } catch (err) {
    resultsDiv.innerHTML = 'Error fetching recipes';
    console.error(err);
  }
});

function displayResults(recipes) {
  if (recipes.length === 0) {
    resultsDiv.innerHTML = 'No recipes found';
    return;
  }

  resultsDiv.innerHTML = recipes.map(r => `
    <div class="card">
      <h3>${r.title}</h3>
      <img src="${r.image}" alt="${r.title}" />
      <p>Ready in ${r.readyInMinutes} mins • Servings: ${r.servings}</p>
    </div>
  `).join('');
}
