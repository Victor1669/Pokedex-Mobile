import React from "react";
import { View, FlatList, Image, Text, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { RootState } from "../../store/store";
import { Pokemon } from "../../Types/PokemonTypes";
import PokemonCard from "../pokedex/components/pokemonCard";
import pokedexStyles from "../pokedex/pokedex.css";
import bagStyles from "./pokebag.css";
import { useNavigation } from "@react-navigation/native";

export default function PokeBagContainer() {
  const { t } = useTranslation();
  const pokebag = useSelector((state: RootState) => state.pokebag);
  const navigation = useNavigation<any>();

  const EmptyBag = () => (
    <View style={bagStyles.emptyContainer}>
      <Text style={bagStyles.emptyText}>{t("Sua Pokebag está vazia")}</Text>
    </View>
  );

  return (
    <View style={pokedexStyles.pokedexContainer}>
      <Image
        source={require("../../assets/logo.webp")}
        style={pokedexStyles.logo}
      />

      <FlatList
        data={pokebag}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item: Pokemon) => `${item.id}`}
        renderItem={({ item }: { item: Pokemon }) => (
          <PokemonCard pokemon={item} />
        )}
        ListEmptyComponent={EmptyBag}
        contentContainerStyle={pokedexStyles.flatListContentContainer}
      />

      <TouchableOpacity
        style={bagStyles.backButton}
        onPress={() => navigation.navigate("Pokedex")}
      >
        <Text style={bagStyles.backButtonText}>{t("Voltar para Pokedex")}</Text>
      </TouchableOpacity>
    </View>
  );
}
