const pokemons = [
    { id: 25, name: 'Pikachu', type: 'electric' },
    { id: 1, name: 'Bulbasaur', type: 'grass' },
    { id: 4, name: 'Charmander', type: 'fire' },
    // Adicione mais aqui
  ];
  
  const lista = document.getElementById('lista-pokemon');
  
  pokemons.forEach(pokemon => {
    const li = document.createElement('li');
    li.className = `pokemon ${pokemon.type}`;
    li.innerHTML = `
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png" alt="${pokemon.name}" />
      <p>${pokemon.name}</p>
    `;
    lista.appendChild(li);
  });