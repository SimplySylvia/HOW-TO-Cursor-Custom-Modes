import { Pokemon } from "~/db/models/Pokemon";

// Official Pokémon type colors
const typeColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};

// Function to lighten a hex color for subtle borders
const lightenColor = (hex: string, percent: number = 0.3): string => {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent * 100);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
};

const Card = ({ pokemon }: { pokemon: Pokemon }) => {
  const typeColor = typeColors[pokemon.type.toLowerCase() as keyof typeof typeColors] || '#777';
  const borderColor = lightenColor(typeColor, 0.2); // Lighten by 20% for more visible border
  
  return (
    <li className="mb-4">
      <div 
        className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-4 border-4 border-solid hover:scale-105 hover:cursor-pointer"
        style={{ borderColor: borderColor }}
      >
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <img 
              src={pokemon.image} 
              alt={pokemon.name} 
              className="w-16 h-16 rounded-lg bg-gray-50 p-2 border border-gray-200" 
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 capitalize mb-1">
              {pokemon.name}
            </h3>
            <div className="flex items-center">
              <span 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white capitalize"
                style={{ backgroundColor: typeColor }}
              >
                {pokemon.type}
              </span>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

export default Card;