import { ActionFunctionArgs, redirect } from "@remix-run/node";
import { Pokemon } from "~/db/models";

// Available Pokemon types from the Card component
const pokemonTypes = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison',
  'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark',
  'steel', 'fairy'
];

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const name = formData.get("name");
  const image = formData.get("image");
  const type = formData.get("type");
  
  await Pokemon.create({ 
    name: name as string, 
    image: image as string, 
    type: type as string 
  });
  
  return redirect("/pokedex");
}

export default function Page() {
  return (
    <div className="max-w-[500px] mx-auto">
      <h1 className="text-2xl font-bold mb-4">Register Pokemon</h1>
      <form method="post" className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Pokemon Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter a pokemon name"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
            Image URL
          </label>
          <input
            type="url"
            id="image"
            name="image"
            placeholder="Enter image URL (e.g., https://example.com/pokemon.png)"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
            Pokemon Type
          </label>
          <select
            id="type"
            name="type"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Select a Pokemon type</option>
            {pokemonTypes.map((type) => (
              <option key={type} value={type} className="capitalize">
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        <button
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
          type="submit"
        >
          Register Pokemon
        </button>
      </form>
    </div>
  )
}