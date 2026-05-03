import { useDispatch } from "react-redux";
import { Image, TextInput, View } from "react-native";
import { useTranslation } from "react-i18next";

import { AppDispatch } from "../../../store/store";

import { fetchPokemonByName } from "../../../services/services";

import styles from "../pokedex.css";

export default function PokeDexHeader({
  query,
  setQuery,
}: {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  function handleSearch() {
    dispatch(fetchPokemonByName(query));
  }

  return (
    <View>
      <Image
        source={require("../../../assets/logo.webp")}
        style={styles.logo}
      />

      <TextInput
        placeholder={t("Search Pokémon...")}
        value={query}
        onChangeText={(text) => {
          setQuery(text);
          if (!text.trim()) dispatch(fetchPokemonByName(""));
        }}
        onSubmitEditing={handleSearch}
        style={styles.searchInput}
        autoCapitalize="none"
        returnKeyType="search"
      />
    </View>
  );
}
