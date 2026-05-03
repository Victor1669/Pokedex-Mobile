import React, { useState, useRef } from "react";
import { FlatList, View, Text, Pressable } from "react-native";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { RootState } from "../../../store/store";
import { Pokemon } from "../../../Types/PokemonTypes";
import PokemonCard, { PokemonCardHandle } from "./pokemonCard";
import PokeBagLink from "../../../ui/PokeBagLink";
import styles from "../pokedex.css";

export default function PokemonList() {
  const pokemons = useSelector((state: RootState) => state.pokemons);
  const loading = useSelector((state: RootState) => state.loading);
  const { t } = useTranslation();

  const [scrollEnabled, setScrollEnabled] = useState(true);
  const [isOverBag, setIsOverBag] = useState(false);
  const [bagLayout, setBagLayout] = useState<{
    x: number;
    width: number;
  } | null>(null);

  const [activePokemonId, setActivePokemonId] = useState<number | null>(null);
  const cardRefs = useRef<Record<number, PokemonCardHandle | null>>({});

  function handleCancelSelection() {
    if (activePokemonId !== null) {
      cardRefs.current[activePokemonId]?.handleReleaseCard();
      setActivePokemonId(null);
    }
    setScrollEnabled(true);
  }

  function EmptyList() {
    return (
      <View style={styles.emptyContainer}>
        {!loading && (
          <Text style={styles.emptyText}>{t("No Pokémon found")}</Text>
        )}
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <PokeBagLink isOver={isOverBag} setBagLayout={setBagLayout} />
      <FlatList
        data={pokemons}
        numColumns={2}
        scrollEnabled={scrollEnabled}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item: Pokemon, index: number) => `${item.id}-${index}`}
        renderItem={({ item }: { item: Pokemon }) => (
          <PokemonCard
            pokemon={item}
            setScrollEnabled={setScrollEnabled}
            bagLayout={bagLayout}
            setIsOverBag={setIsOverBag}
          />
        )}
        ListEmptyComponent={loading ? null : EmptyList}
        contentContainerStyle={[
          styles.flatListContentContainer,
          { paddingTop: 60 },
        ]}
      />
      {!scrollEnabled && (
        <Pressable
          onPress={handleCancelSelection}
          style={{ backgroundColor: "yellow", padding: 10, margin: 5 }}
        >
          <Text style={{ textAlign: "center" }}>Cancelar seleção</Text>
        </Pressable>
      )}
    </View>
  );
}
