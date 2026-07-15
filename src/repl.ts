import type { State } from "./state.js";


export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/);
}


export function startREPL(state: State) {

  state.rl.prompt();


  state.rl.on("line",async (line) => {

    const words = cleanInput(line);


    if (words.length === 0 || words[0] === "") {
      state.rl.prompt();
      return;
    }


    const command = state.commands[words[0]];
    const args = words.slice(1);

    if (command) {
      try {
       await command.callback(state, ...args);
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    } else {
      console.log("Unknown command");
    }


    state.rl.prompt();
  });
}
