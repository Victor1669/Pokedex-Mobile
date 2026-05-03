import { ToastAndroid } from "react-native";

import { Pokemon, PokemonColorKeys } from "../Types/PokemonTypes";

export const pokemonColors: Record<PokemonColorKeys, string> = {
  normal: "#A8A878",
  fighting: "#C03028",
  flying: "#A890F0",
  poison: "#A040A0",
  ground: "#E0C068",
  rock: "#B8A038",
  bug: "#A8B820",
  ghost: "#705898",
  steel: "#B8B8D0",
  fire: "#FA6C6C",
  water: "#6890F0",
  grass: "#48CFB2",
  electric: "#FFCE4B",
  psychic: "#F85888",
  ice: "#98D8D8",
  dragon: "#7038F8",
  dark: "#705848",
  fairy: "#EE99AC",
};

export const setNext = (payload: string | null) => ({
  type: "NEXT/SETNEXT",
  payload,
});

export const setLoading = (payload: boolean) => ({
  type: "LOADING/SETLOADING",
  payload,
});

export const addPokemons = (payload: Pokemon[]) => ({
  type: "POKEMONS/ADDPOKEMONS",
  payload,
});

export const setPokemons = (payload: Pokemon[]) => ({
  type: "POKEMONS/SET_POKEMONS",
  payload,
});

export const addMoves = (payload: any[]) => ({
  type: "POKEMONDETAIL/ADDMOVES",
  payload,
});

export const addTypes = (payload: any[]) => ({
  type: "POKEMONDETAIL/ADDTYPES",
  payload,
});

export const addPokebag = (payload: Pokemon) => {
  ToastAndroid.show("Pokémon adicionado à Pokébag!", ToastAndroid.SHORT);
  return {
    type: "POKEBAG/ADDPOKEBAG",
    payload,
  };
};

export const deletePokebag = (payload: { id: number }) => {
  ToastAndroid.show("Pokémon removido da Pokébag!", ToastAndroid.SHORT);
  return {
    type: "POKEBAG/DELETEPOKEBAG",
    payload,
  };
};

export const setPokemonDetail = (payload: number) => ({
  type: "POKEMONDETAIL/SET_POKEMON_DETAIL",
  payload,
});
