import type { State } from "./state.js";

export async function commandExplore(state: State, ...args : string[] ): Promise<void> {
  
  const locationName = args[0];
  const location = await state.pokeapi.fetchLocation(locationName);

  console.log(`Exploring ${locationName}...`);
  console.log("Found Pokemon:");
  for (const encounter of location.pokemon_encounters) {
    console.log(encounter.pokemon.name);
  }
  console.log("");

  
}
