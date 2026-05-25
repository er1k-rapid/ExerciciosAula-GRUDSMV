// CLI que busca informações de Pokémon na PokéAPI

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1); // Função para capitalizar a primeira letra de uma string

const input = process.argv[2]; // Obtém o nome ou ID do Pokémon a partir dos argumentos da linha de comando

if (!input) {
  console.log('Por favor, informe o nome ou ID de um Pokémon!');
  process.exit(1);
}

// Função para buscar e exibir as informações do Pokémon
const fetchPokemon = async (nameOrId: string) => {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId.toLowerCase()}`); // Faz a requisição para a PokéAPI usando o nome ou ID fornecido
    if (!response.ok) {
      console.log('Pokémon não encontrado!');
      return;
    }

    const data = await response.json();

    const name = capitalize(data.name); // Capitaliza o nome do Pokémon
    const height = data.height / 10; // Converte a altura de decímetros para metros
    const weight = data.weight / 10; // Converte o peso de hectogramas para quilogramas
    const types = data.types.map((t: any) => capitalize(t.type.name)).join(', '); // Mapeia os tipos do Pokémon, capitaliza e junta em uma string

    console.log(`${name} – ${height} m – ${weight} kg – ${types}`); // Exibe as informações do Pokémon no formato solicitado
  } catch (error) {
    console.log('Erro de rede. Tente novamente.');
  }
};

fetchPokemon(input);