let selectedIngredients = [];

async function updateSearch() {
  const container = document.getElementById('results');
  
  if (selectedIngredients.length === 0) {
    container.innerHTML = '<p class="text-slate-400 italic">Añade ingredientes para filtrar...</p>';
    return;
  }

  const params = new URLSearchParams({ 
    ingredients: selectedIngredients.join(','),
    t: Date.now() 
  });
  
  try {
    const res = await fetch(`/api/recipes?${params}`);
    const data = await res.json();
    
    container.innerHTML = data.length > 0 
      ? data.map(r => `
          <div class="p-4 bg-blue-50 border border-blue-200 rounded-xl flex justify-between items-center hover:border-blue-400 transition-all shadow-sm">
            <span class="font-bold text-blue-900">${r.name}</span>
            <span class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded border border-blue-200 uppercase font-bold">${r.category || 'N/A'}</span>
          </div>
        `).join('')
      : '<p class="text-red-500 font-medium">No encontramos recetas con esos ingredientes.</p>';
  } catch (err) {
    container.innerHTML = '<p class="text-red-500">Error al conectar con el servidor.</p>';
  }
}

function addIngredient() {
  const input = document.getElementById('input');
  const val = input.value.trim().toLowerCase();
  
  if (val && !selectedIngredients.includes(val)) {
    selectedIngredients.push(val);
    renderChips();
    updateSearch();
    input.value = '';
  }
}

function removeIngredient(ing) {
  selectedIngredients = selectedIngredients.filter(i => i !== ing);
  renderChips();
  updateSearch();
}

function renderChips() {
  const chipContainer = document.getElementById('chips');
  chipContainer.innerHTML = selectedIngredients.map(ing => `
    <span class="bg-blue-100 px-4 py-1.5 rounded-full text-sm text-blue-900 font-bold flex items-center shadow-sm">
      ${ing} 
      <button onclick="removeIngredient('${ing}')" class="ml-2 hover:text-blue-600 font-bold">✕</button>
    </span>
  `).join('');
}