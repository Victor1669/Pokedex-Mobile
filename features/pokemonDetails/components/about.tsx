import React, { useState, useEffect } from "react";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import styles from "../pokemonDetails.css";
import { Pokemon } from "../../../Types/PokemonTypes";

interface AboutProps {
  item: Pokemon;
}

export default function About({ item }: AboutProps) {
  const { t } = useTranslation();
  const [abilities, setAbilities] = useState<string[]>([]);

  useEffect(() => {
    const getAbility = () => {
      const arr = item.abilities.map((ability) => t(ability.ability.name));
      setAbilities(arr);
    };
    getAbility();
  }, [item.abilities, t]);

  return (
    <View style={styles.about__container}>
      <View style={styles.about__row}>
        <Text style={styles.about__title}>{t("species")}</Text>
        <Text style={styles.about__text}>{item.species.name}</Text>
      </View>
      <View style={styles.about__row}>
        <Text style={styles.about__title}>{t("height")}</Text>
        <Text style={styles.about__text}>{item.height}</Text>
      </View>
      <View style={styles.about__row}>
        <Text style={styles.about__title}>{t("weight")}</Text>
        <Text style={styles.about__text}>{item.weight}</Text>
      </View>
      <View style={styles.about__row}>
        <Text style={styles.about__title}>{t("abilities")}</Text>
        <Text style={styles.about__text}>{abilities.join(", ")}</Text>
      </View>
    </View>
  );
}
