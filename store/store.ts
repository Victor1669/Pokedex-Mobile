import {
  legacy_createStore as createStore,
  applyMiddleware,
  AnyAction,
} from "redux";
import { thunk, ThunkDispatch } from "redux-thunk";
import { Pokemon } from "../Types/PokemonTypes";

export interface RootState {
  pokemons: Pokemon[];
  pokebag: Pokemon[];
  pokemonDetail: Partial<Pokemon>;
  next: string | null;
  loading: boolean;
}

const initialState: RootState = {
  pokemons: [],
  pokebag: [],
  pokemonDetail: {},
  next: null,
  loading: false,
};

function reducer(
  state: RootState = initialState,
  action: AnyAction,
): RootState {
  const { payload } = action;
  const { pokemons, pokebag, pokemonDetail } = state;

  switch (action.type) {
    /* ADICIONA MAIS POKEMONS A LISTA ATUAL */
    case "POKEMONS/ADDPOKEMONS":
      const filteredPayload = payload.filter(
        (newPokemon: Pokemon) => !pokemons.some((p) => p.id === newPokemon.id),
      );
      return {
        ...state,
        pokemons: [...pokemons, ...filteredPayload],
      };

    /* DEFINE A LISTA DE POKEMONS */
    case "POKEMONS/SET_POKEMONS":
      return { ...state, pokemons: payload };

    /* ADICIONA MOVIMENTOS AO POKEMON */
    case "POKEMONDETAIL/ADDMOVES":
      return {
        ...state,
        pokemonDetail: { ...pokemonDetail, moves: payload },
      };

    /* ADICIONA TIPOS AO POKEMON */
    case "POKEMONDETAIL/ADDTYPES":
      return {
        ...state,
        pokemonDetail: { ...pokemonDetail, types: payload },
      };

    /* DEFINE OS DETALHES DO POKEMON */
    case "POKEMONDETAIL/SET_POKEMON_DETAIL":
      const selectedPokemon = pokemons.find((p) => p.id === payload);
      return {
        ...state,
        pokemonDetail: selectedPokemon ? { ...selectedPokemon } : pokemonDetail,
      };

    /* ADICIONA POKEMON AO POKEBAG */
    case "POKEBAG/ADDPOKEBAG":
      return { ...state, pokebag: [...pokebag, payload] };

    /* REMOVE POKEMON DO POKEBAG */
    case "POKEBAG/DELETEPOKEBAG":
      return {
        ...state,
        pokebag: pokebag.filter((e) => e.id !== payload.id),
      };

    /* ATUALIZA A PRÓXIMA URL PARA FUTURAS REQUISIÇÕES */
    case "NEXT/SETNEXT":
      return { ...state, next: payload };

    /* DEFINE O ESTADO DE CARREGAMENTO */
    case "LOADING/SETLOADING":
      return { ...state, loading: payload };

    default:
      return state;
  }
}

export const store = createStore(reducer, applyMiddleware(thunk));

export type AppDispatch = ThunkDispatch<RootState, any, AnyAction>;
export default store;
