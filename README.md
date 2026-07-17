# Pokedex CLI

A command-line Pokedex application built with TypeScript and Node.js using the public PokeAPI.

The application allows users to explore Pokémon locations, catch Pokémon, inspect caught Pokémon, and view their personal Pokedex.

## Features

- Browse Pokémon location areas
- Move forward and backward through location pages
- Explore a specific location area
- View Pokémon available in each location
- Catch Pokémon using a probability system
- Store caught Pokémon in a personal Pokedex
- Inspect detailed information about caught Pokémon
- Cache API responses to reduce repeated network requests
- Automatically remove expired cache entries
- Interactive command-line REPL

## Technologies

- TypeScript
- Node.js
- PokeAPI
- Vitest
- Git
- GitHub

## Project Structure

```text
pokedex/
├── src/
│   ├── command_catch.ts
│   ├── command_exit.ts
│   ├── command_explore.ts
│   ├── command_help.ts
│   ├── command_inspect.ts
│   ├── command_map.ts
│   ├── command_mapb.ts
│   ├── command_pokedex.ts
│   ├── main.ts
│   ├── pokeapi.ts
│   ├── pokecache.ts
│   ├── pokecache.test.ts
│   ├── repl.test.ts
│   ├── repl.ts
│   └── state.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/USERNAME/pokedex.git
```

Move into the project folder:

```bash
cd pokedex
```

Install the dependencies:

```bash
npm install
```

## Running the Application

Start the application:

```bash
npm run dev
```

The command-line interface starts with:

```text
Pokedex >
```

## Available Commands

### `help`

Displays all available commands.

```text
help
```

### `map`

Displays the next 20 Pokémon location areas.

```text
map
```

### `mapb`

Displays the previous 20 Pokémon location areas.

```text
mapb
```

### `explore`

Displays all Pokémon available in a specific location area.

```text
explore pastoria-city-area
```

Example output:

```text
Exploring pastoria-city-area...
Found Pokemon:
  - tentacool
  - tentacruel
  - magikarp
  - gyarados
```

### `catch`

Attempts to catch a Pokémon.

```text
catch pikachu
```

Example output:

```text
Throwing a Pokeball at pikachu...
pikachu was caught!
```

Pokémon with higher base experience are more difficult to catch.

### `inspect`

Displays detailed information about a caught Pokémon.

```text
inspect pikachu
```

Example output:

```text
Name: pikachu
Height: 4
Weight: 60
Stats:
  -hp: 35
  -attack: 55
  -defense: 40
  -special-attack: 50
  -special-defense: 50
  -speed: 90
Types:
  - electric
```

A Pokémon must be caught before it can be inspected.

### `pokedex`

Displays all Pokémon caught during the current session.

```text
pokedex
```

Example output:

```text
Your Pokedex:
  - pikachu
  - squirtle
  - pidgey
```

### `exit`

Closes the application.

```text
exit
```

## Caching

The application includes a custom generic cache system.

API responses are stored using request URLs as cache keys. When the same data is requested again, the cached response is returned instead of making another network request.

The cache includes:

- Generic cached values
- Creation timestamps
- Automatic cleanup of expired entries
- A repeating cleanup loop using `setInterval`
- Timer cleanup using `clearInterval`

## Running Tests

Run all tests:

```bash
npm run test
```

Run the cache tests only:

```bash
npx vitest run src/pokecache.test.ts
```

## Build

Compile the TypeScript source code:

```bash
npm run build
```

The compiled JavaScript files are created inside the `dist` directory.

## API

This project uses the free public PokeAPI.

Main endpoints used:

```text
/location-area
/location-area/{name}
/pokemon/{name}
```

## Learning Objectives

This project was created to practice:

- TypeScript classes and types
- Generic types
- Private class fields
- Maps and records
- Asynchronous programming
- Fetching data from APIs
- Caching
- Timers
- Command-line applications
- REPL design
- Unit testing with Vitest
- Git and GitHub workflows

## License

This project was created for educational purposes.
