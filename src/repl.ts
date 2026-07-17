import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import type { CLICommand, State } from "./state.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";


export function getCommands(): Record<string, CLICommand> {


  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },

    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,

    },
     explore: {
      name: "explore",
      description: "Explore a location area",
      callback: commandExplore,
    },

     catch: {
      name: "catch",
      description: "Catch a Pokemon",
      callback: commandCatch,
    },

     pokedex: {
      name: "pokedex",
      description: "List all caught Pokemon",
      callback: commandPokedex,
    },

    inspect: {
      name: "inspect",
      description: "Inspect a caught Pokemon",
      callback: commandInspect,
    },
    
    map: {
      name: "map",
      description: "Displays the next 20 locations",
      callback: commandMap,
    },
    
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 locations",
      callback: commandMapb,
    },

  };
}

export function cleanInput(input: string): string[] {
  const cleaned = input.trim().toLowerCase();

  if (cleaned === "") {
    return [];
  }

  return cleaned.split(/\s+/);
}




export async function startREPL(state: State): Promise<void> {
  const rl = state.readline;
  const commands = state.commands;

  rl.prompt();

  rl.on("line", async(input) => {
    const words = cleanInput(input);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const command = commands[commandName];

    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...words.slice(1));
    } catch (error) {
      console.log(error);
    }

    rl.prompt();
  });
}
