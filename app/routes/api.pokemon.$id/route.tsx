import type { LoaderFunctionArgs, TypedResponse } from "@remix-run/node";
import { apiJson, type ApiResponse } from "~/formatters";
import { Pokemon } from "~/db/models";
import { type PokemonName } from "~/db/models/Pokemon";

export async function loader({ params }: LoaderFunctionArgs): Promise<TypedResponse<ApiResponse<PokemonName>>> {
  const id = Number(params.id);

  return apiJson(await Pokemon.findOne(id), 200);
}