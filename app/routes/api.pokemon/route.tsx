import type { ActionFunctionArgs, TypedResponse } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { Pokemon } from "~/db/models";
import { type Pokemon as PokemonType } from "~/db/models/Pokemon";
import { apiError, ApiErrorResponse, apiJson, type ApiResponse } from "~/formatters";


// Because we do not have a default export, this is treated as a resouce route
// we will be using the loader and action functions to handle the request and response



/**
 * Loader function for the Pokemon API resource route.
 * 
 * Endpoint: /api/pokemon
 * Method:    GET
 * 
 * Returns a JSON response containing the list of mock Pokemon names.
 * 
 * @param request - The request object containing the form data.
 * @returns A TypedResponse<ApiResponse<Pokemon>> containing the list of mock Pokemon names.
 */
export async function loader(): Promise<TypedResponse<ApiResponse<PokemonType[]>>> {
  return apiJson(await Pokemon.findAll());
}

/**
 * Action function for the Pokemon API resource route.    
 * Endpoint: /api/pokemon
 * Method:    POST
 * 
 * Adds a new Pokemon to the list of mock Pokemon names.
 * Returns a redirect to the Pokemon API resource route.
 * 
 * @param request - The request object containing the form data.
 * @returns A TypedResponse<ApiErrorResponse> or a Response object for the redirect.
 */
export async function action({ request }: ActionFunctionArgs): Promise<TypedResponse<ApiErrorResponse> | Response> {
  const formData = await request.formData();
  const newPokemonName = formData.get("pokemon") as string;  
  const newPokemonImage = formData.get("image") as string;
  const newPokemonType = formData.get("type") as string;

  if (!newPokemonName || !newPokemonImage || !newPokemonType) {
    return apiError("Pokemon is required", 400);
  }

  if (await Pokemon.exists({ name: newPokemonName, image: newPokemonImage, type: newPokemonType })) {
    return apiError("Pokemon already exists", 400);
  }

  await Pokemon.create({ name: newPokemonName, image: newPokemonImage, type: newPokemonType });

  return redirect("/api/pokemon");
 }