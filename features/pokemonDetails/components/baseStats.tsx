import React from "react";
import { Text, View, ScrollView } from "react-native";
import { ProgressBar } from "react-native-paper";
import { useTranslation } from "react-i18next";
import styles from "../pokemonDetails.css";
import { Pokemon } from "../../../Types/PokemonTypes";

interface StatsProps {
  item: Pokemon;
}

export default function Stats({ item }: StatsProps) {
  const { t } = useTranslation();

  return (
    <ScrollView
      contentContainerStyle={styles.container__stats}
      showsVerticalScrollIndicator={false}
    >
      {item.stats.map((stat, idx) => (
        <View key={idx} style={styles.stats__row}>
          <Text style={styles.stats__title}>{t(stat.stat.name)}</Text>
          <Text style={styles.stats__value}>{stat.base_stat}</Text>
          <View style={styles.stats__barContainer}>
            <ProgressBar progress={stat.base_stat / 100} color="#6200ee" />
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
