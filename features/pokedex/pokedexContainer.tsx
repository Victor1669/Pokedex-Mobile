import { useEffect, useState } from "react";
import { View, Button } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import { RootState, AppDispatch } from "../../store/store";
import { fetchPokemons } from "../../services/services";

import PokemonList from "./components/pokemonList";
import PokeDexHeader from "./components/pokedexHeader";

import styles from "./pokedex.css";

export default function PokedexContainer() {
  const dispatch = useDispatch<AppDispatch>();

  const next = useSelector((state: RootState) => state.next);
  const { t } = useTranslation();

  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    dispatch(fetchPokemons(next));
  }, []);

  return (
    <View style={styles.pokedexContainer}>
      <PokeDexHeader query={query} setQuery={setQuery} />

      <PokemonList />

      {!query && (
        <Button
          title={t("Show More")}
          onPress={() => dispatch(fetchPokemons(next))}
        />
      )}
    </View>
  );
}
