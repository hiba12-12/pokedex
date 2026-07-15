import type { State } from "./state.js";


export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {


  if (args.length === 0) {
    console.log("Please provide a Pokemon name");
    return;
  }


  const pokemonName = args[0];


  console.log(
    `Throwing a Pokeball at ${pokemonName}...`
  );


  const pokemon =
    await state.api.fetchPokemon(pokemonName);



  const chance = 100 - pokemon.base_experience;

  if (Math.random() * 100 < chance) {
    console.log(`${pokemon.name} was caught!`);
    state.pokedex[pokemon.name] = pokemon;
  } else {
    console.log(`${pokemon.name} escaped!`);
   }  


  state.pokedex[pokemonName] = pokemon;
}
