
export type PokemonId = number;
export type PokemonName = string;
export type Registration = {
  id: number;
  pokemon: PokemonName;
  image: string;
  type: string;
  createdAt: Date;
}

export type Pokemon = {
  name: string;
  image: string;
  type: string;
};

const POKEMON_MOCK: Pokemon[] = [
  {
    name: "bulbasaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    type: "grass",
  },
  {
    name: "ivysaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png",
    type: "grass",
  },
  {
    name: "venusaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png",
    type: "grass",
  },
  {
    name: "charmander",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
    type: "fire",
  },
  {
    name: "charmeleon",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png",
    type: "fire",
  },
  {
    name: "charizard",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png",
    type: "fire",
  },
  {
    name: "squirtle",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    type: "water",
  },
  {
    name: "wartortle",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png",
    type: "water",
  },
  {
    name: "blastoise",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png",
    type: "water",
  },
]



class PokemonResource {
  private pokemon: Pokemon[];
  private registrations: Registration[];

  constructor() {
    this.pokemon = POKEMON_MOCK;
    this.registrations = [];
  }

  async findAll(): Promise<Pokemon[]> {
    return this.pokemon;
  }

  async findOne(id: PokemonId): Promise<Pokemon> {
    return this.pokemon[id];
  }

  async create(pokemon: Pokemon): Promise<Pokemon[]> {
    this.pokemon.push(pokemon);
    this.registrations.push({
      id: this.registrations.length + 1,
      createdAt: new Date(),
      pokemon: pokemon.name,
      image: pokemon.image,
      type: pokemon.type,
    });
    return this.pokemon;
  }

  async exists(pokemon: Pokemon): Promise<boolean> {
    return this.pokemon.some(p => p.name === pokemon.name);
  }

  async search(query: string): Promise<Pokemon[]> {
    if (!query.trim()) {
      return this.pokemon;
    }

    const searchTerm = query.toLowerCase().trim();
    return this.pokemon.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchTerm)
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