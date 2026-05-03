import { Dispatch } from "@reduxjs/toolkit";
import {
  addMoves,
  addPokemons,
  addTypes,
  setLoading,
  setNext,
  setPokemonDetail,
  setPokemons,
} from "../store/action";
import { Pokemon } from "../Types/PokemonTypes";

export { fetchPokemons, fetchPokemonByName, fetchPokemonDetail };

function fetchPokemons(next: string | null) {
  return async (dispatch: Dispatch) => {
    try {
      dispatch(setLoading(true));
      const url =
        next || "https://pokeapi.co/api/v2/pokemon/?offset=0&limit=10";
      const res = await fetch(url);
      const result = await res.json();

      const pokemonsArray: Pokemon[] = [];
      for await (const pokemon of result.results) {
        const detailRes = await fetch(pokemon.url);
        const data = await detailRes.json();

        pokemonsArray.push({
          id: data.id,
          name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
          type: data.types[0].type.name,
          types: data.types,
          moves: data.moves,
          order: data.order,
          imgUrl: data.sprites.other["official-artwork"].front_default,
          species: data.species.name,
          height: data.height,
          weight: data.weight,
          abilities: data.abilities,
          stats: data.stats,
        });
      }

      if (!next) {
        dispatch(setPokemons(pokemonsArray));
      } else {
        dispatch(addPokemons(pokemonsArray));
      }

      dispatch(setNext(result.next));
      dispatch(setLoading(false));
    } catch (error) {
      console.error(error);
      dispatch(setLoading(false));
    }
  };
}

function fetchPokemonByName(name: string) {
  return async (dispatch: Dispatch) => {
    try {
      if (!name.trim()) {
        dispatch(setNext(null));
        return (dispatch as any)(fetchPokemons(null));
      }

      dispatch(setLoading(true));
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`,
      );

      if (!res.ok) {
        dispatch(setPokemons([]));
        dispatch(setLoading(false));
        return;
      }

      const data = await res.json();

      const pokemonData: Pokemon = {
        id: data.id,
        name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
        type: data.types[0].type.name,
        types: data.types,
        moves: data.moves,
        order: data.order,
        imgUrl: data.sprites.other["official-artwork"].front_default,
        species: data.species.name,
        height: data.height,
        weight: data.weight,
        abilities: data.abilities,
        stats: data.stats,
      };

      dispatch(setPokemons([pokemonData]));
      dispatch(setNext(null));
      dispatch(setLoading(false));
    } catch (error) {
      dispatch(setPokemons([]));
      dispatch(setLoading(false));
    }
  };
}

function fetchPokemonDetail(url: string) {
  return async (dispatch: Dispatch) => {
    try {
      dispatch(setLoading(true));
      const res = await fetch(url);
      const result = await res.json();

      const id = +url.split("pokemon/")[1].split("/");

      dispatch(setPokemonDetail(id));
      dispatch(addMoves(result.moves));
      dispatch(addTypes(result.types));
      dispatch(setLoading(false));
    } catch (error) {
      console.error(error);
      dispatch(setLoading(false));
    }
  };
}
