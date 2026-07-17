import { Cache } from "./pokecache.js";

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};


export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};


export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache = new Cache(120000);
  constructor() {}

  async fetchLocations(pageURL?: string,): Promise<ShallowLocations> {
    const url =
      pageURL ?? `${PokeAPI.baseURL}/location-area?limit=20`;


    const cached = this.#cache.get<ShallowLocations>(url);
    if(cached !== undefined)
      {
        return cached;
      }

    const response = await fetch(url);
  
    if (!response.ok) {
      throw new Error(
        `Failed to fetch locations: ${response.status}`,
      );
    }

    return (await response.json()) as ShallowLocations;
  }  


  async fetchLocation(locationName: string,): Promise<Location> {
    const response = await fetch(
      `${PokeAPI.baseURL}/location-area/${locationName}`,
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch location: ${response.status}`,
      );
    }

    return (await response.json()) as Location;
  }


  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
  
    const cached = this.#cache.get<Pokemon>(url);

    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch Pokemon: ${response.status}`,
      );
    }

    const data = (await response.json()) as Pokemon;
  
    this.#cache.add(url, data);
  
    return data;
}
  
}




