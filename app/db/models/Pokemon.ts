export type Pokemon = string[];
export type PokemonId = number;
export type PokemonName = string;
export type Registration = {
  id: number;
  pokemon: PokemonName;
  createdAt: Date;
}

const POKEMON_MOCK: Pokemon = [
  "bulbasaur",
  "ivysaur",
  "venusaur",
  "charmander",
  "charmeleon",
  "charizard",
  "squirtle",
  "wartortle",
  "blastoise",
]



class PokemonResource {
  private pokemon: Pokemon;
  private registrations: Registration[];

  constructor() {
    this.pokemon = POKEMON_MOCK;
    this.registrations = [];
  }

  async findAll(): Promise<Pokemon> {
    return this.pokemon;
  }

  async findOne(id: PokemonId): Promise<PokemonName> {
    return this.pokemon[id];
  }

  async create(pokemon: PokemonName): Promise<Pokemon> {
    this.pokemon.push(pokemon);
    this.registrations.push({
      id: this.registrations.length + 1,
      pokemon,
      createdAt: new Date(),
    });
    return this.pokemon;
  }

  async exists(pokemon: PokemonName): Promise<boolean> {
    return this.pokemon.includes(pokemon);
  }

  async search(query: string): Promise<Pokemon> {
    if (!query.trim()) {
      return this.pokemon;
    }

    const searchTerm = query.toLowerCase().trim();
    return this.pokemon.filter(pokemon =>
      pokemon.toLowerCase().includes(searchTerm)
    );
  }

  async count(): Promise<number> {
    return this.pokemon.length;
  }

  async getRegistrations(): Promise<Registration[]> {
    return this.registrations;
  }

}

export default new PokemonResource();