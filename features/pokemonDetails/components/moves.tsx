import React from "react";
import { Text, View, ScrollView } from "react-native";
import { useTranslation } from "react-i18next";
import styles from "../pokemonDetails.css";
import { pokemonColors } from "../../../store/action";
import { Pokemon, PokemonColorKeys } from "../../../Types/PokemonTypes";

interface MovesProps {
  item: Pokemon;
}

export default function Moves({ item }: MovesProps) {
  const { t } = useTranslation();
  const pokemonColor = pokemonColors[item.type as PokemonColorKeys];

  return (
    <ScrollView>
      <View style={styles.moves__container}>
        {item.moves.map((move, idx) => (
          <View
            key={idx}
            style={[styles.move__badge, { backgroundColor: pokemonColor }]}
          >
            <Text style={styles.move__text}>{t(move.move.name)}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
