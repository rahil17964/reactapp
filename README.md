# Pokédex Explorer

A simple React web app for browsing the first 50 Pokemon from the PokeAPI. Built as a college assignment to demonstrate core React concepts like hooks, props, conditional rendering, and API integration.

## Project Overview

Pokédex Explorer lets you view Pokemon in a responsive grid, search by name, open a detail modal, and mark favorites. All styling uses plain CSS — no UI libraries.

## Features

- **Pokemon List** — Fetches and displays the first 50 Pokemon with image and name
- **Search** — Instant filter by Pokemon name
- **Pokemon Details** — Modal with height, weight, abilities, types, and base experience
- **Loading State** — Shows a message while data is loading
- **Error State** — Friendly message if the API fails
- **Favorites** — Star/unstar Pokemon (stored in React state only)

## React Concepts Used

| Concept | Where Used |
|---------|------------|
| `useState` | Pokemon list, search, loading, error, favorites, modal |
| `useEffect` | Fetch on mount, search logging, unmount cleanup |
| `useMemo` | Filtered Pokemon list in `App.jsx` |
| `React.memo` | `PokemonCard` component |
| Props | Data passed from `App` to child components |
| Conditional Rendering | Loading, error, empty search, and grid views |
| API Integration | PokeAPI list and detail endpoints |

## API Used

- **List:** `https://pokeapi.co/api/v2/pokemon?limit=50`
- **Details:** `https://pokeapi.co/api/v2/pokemon/{id}`

## How to Run

```bash
cd pokedex-explorer
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

```
src/
  components/
    PokemonCard.jsx
    PokemonModal.jsx
    SearchBar.jsx
  App.jsx
  App.css
  index.js
public/
  index.html
```

## Hooks Explained

### useState

Stores data that can change over time. When you call the setter (e.g. `setSearch`), React re-renders the component with the new value.

```jsx
const [search, setSearch] = useState('');
```

### useEffect

Runs side effects after render — like fetching data or logging. The dependency array controls when it runs:

- `[]` — run once on mount
- `[search]` — run when `search` changes
- return function — cleanup on unmount

### useMemo

Caches a computed value and only recalculates when dependencies change. Used here for the filtered list so filtering does not run on every unrelated re-render (e.g. toggling a favorite).

```jsx
const filteredPokemon = useMemo(() => {
  return pokemon.filter(...);
}, [pokemon, search]);
```

### React.memo

Wraps a component so React skips re-rendering it when props have not changed. `PokemonCard` uses this because the parent re-renders often (search, favorites), but each card only needs to update when its own props change.

## Component Lifecycle (with useEffect)

In function components, lifecycle is handled with `useEffect`:

| Phase | Code | When it runs |
|-------|------|--------------|
| Mount | `useEffect(() => { fetchPokemon(); }, [])` | Once when component appears |
| Update | `useEffect(() => { console.log("Search updated"); }, [search])` | When search changes |
| Unmount | `useEffect(() => { return () => { console.log("Component unmounted"); }; }, [])` | When component is removed |

Check the browser console to see the update and unmount logs while using the app.
