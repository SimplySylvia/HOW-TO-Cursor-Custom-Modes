import { useLoaderData, useSearchParams } from "@remix-run/react";
import type { LoaderFunctionArgs, TypedResponse } from "@remix-run/node";
import { apiJson, type ApiResponse } from "~/formatters";
import { Pokemon } from "~/db/models";
import { type Pokemon as PokemonType } from "~/db/models/Pokemon";
import { useEffect, useState } from "react";
import { useDebounce } from "~/hooks";

export async function loader({ request }: LoaderFunctionArgs): Promise<TypedResponse<ApiResponse<PokemonType>>> {
  const url = new URL(request.url);
  const search = url.searchParams.get("search") || "";

  const pokemon = await Pokemon.search(search);
  return apiJson(pokemon, 200);
}

export default function Page() {
  const pokemon = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const currentSearch = searchParams.get("search") || "";
  const [inputValue, setInputValue] = useState(currentSearch);
  const debouncedSearch = useDebounce(inputValue, 300);

  // Update URL when debounced search changes
  useEffect(() => {
    setSearchParams(
      debouncedSearch ? { search: debouncedSearch } : {},
      { replace: true }
    );
  }, [debouncedSearch, setSearchParams]);

  // Update input value when URL changes (e.g., on navigation)
  useEffect(() => {
    setInputValue(currentSearch);
  }, [currentSearch]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <div className="max-w-[500px] mx-auto">
      <h1 className="text-2xl font-bold mb-4">Pokedex</h1>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search Pokémon..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={inputValue}
          onChange={handleSearchChange}
        />
      </div>
      {pokemon && (
        <ul className="list-disc list-inside">
          {pokemon.data.map((pokemon, index) => (
            <li className="text-lg" key={`${pokemon}-${index}`}>
              {pokemon}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}