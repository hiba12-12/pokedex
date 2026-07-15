import { Cache } from "./pokecache.js";
import { PokeAPI } from "./pokeapi.js";
import { createInterface, type Interface } from "readline";
import type { CLICommand } from "./command.js";
import { getCommands } from "./commands.js";

export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  base_experience: number;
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

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  cache:Cache;
  api: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
};


export function initState(): State {
   const pokedex: Record<string, Pokemon> = {};
   const cache = new Cache(1000 * 60 * 5);
   return {
    rl: createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "Pokedex > ",
    }),
    commands: getCommands(),
    pokedex,
    cache,
    api: new PokeAPI(cache),
    nextLocationsURL: null,

    prevLocationsURL: null,
  };
}
