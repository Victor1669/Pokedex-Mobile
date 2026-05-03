export interface Pokemon {
  id: number;
  name: string;
  type: string;
  types: PokemonType[];
  moves: PokemonMove[];
  order: number;
  imgUrl: string;
  species: { name: string; url: string };
  height: number;
  weight: number;
  abilities: PokemonAbility[];
  stats: PokemonStat[];
}

export interface PokemonType {
  slot: number;
  type: { name: string; url: string };
}

export interface PokemonMove {
  move: { name: string; url: string };
}

export interface PokemonAbility {
  ability: { name: string; url: string };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: { name: string; url: string };
}

export type PokemonColorKeys =
  | "normal"
  | "fighting"
  | "flying"
  | "poison"
  | "ground"
  | "rock"
  | "bug"
  | "ghost"
  | "steel"
  | "fire"
  | "water"
  | "grass"
  | "electric"
  | "psychic"
  | "ice"
  | "dragon"
  | "dark"
  | "fairy";
