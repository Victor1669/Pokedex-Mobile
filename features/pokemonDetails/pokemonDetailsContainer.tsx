import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import About from "./components/about";
import Stats from "./components/baseStats";
import Moves from "./components/moves";
import PokeBagButton from "./components/pokebagButton";

import styles from "./pokemonDetails.css";
import { pokemonColors } from "../../store/action";
import { Pokemon, PokemonColorKeys } from "../../Types/PokemonTypes";

type RootStackParamList = {
  PokemonDetails: Pokemon;
};

type Props = NativeStackScreenProps<RootStackParamList, "PokemonDetails">;

export default function PokemonDetailsContainer({ route }: Props) {
  const item = route.params;
  const { t, i18n } = useTranslation();

  const [menu, setMenu] = useState<string>("About");
  const pokemonColor = pokemonColors[item.type as PokemonColorKeys];

  const listMenuInfo: { key: string }[] = [
    { key: "About" },
    { key: "Base Stats" },
    { key: "Moves" },
  ];

  const btnActive = { color: pokemonColor };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: pokemonColor }]}>
      <Text style={styles.text__titleDetail}>{item.name}</Text>

      <View style={styles.header__container}>
        <View style={styles.types__container}>
          {item.types ? (
            item.types.map((type, idx) => (
              <View key={idx} style={styles.type__badge}>
                <Text style={styles.type__text}>{t(type.type.name)}</Text>
              </View>
            ))
          ) : (
            <View />
          )}
        </View>
        <View style={styles.id__container}>
          <Text style={styles.id__text}>
            #{String(item.id).padStart(3, "0")}
          </Text>
        </View>
      </View>

      <View style={styles.image__container}>
        <Image
          style={styles.detail__imagePokemon}
          source={{ uri: item.imgUrl }}
        />
      </View>

      <View style={styles.container__moves}>
        <SafeAreaView style={styles.detail__containerInfo}>
          <PokeBagButton item={item} pokemonColor={pokemonColor} />
          <View style={styles.detail__listTab}>
            {listMenuInfo.map((e) => (
              <TouchableOpacity
                key={e.key}
                style={[
                  styles.detail__btnTab,
                  menu === e.key && {
                    borderBottomWidth: 1,
                    borderBottomColor: pokemonColor,
                  },
                ]}
                onPress={() => setMenu(e.key)}
              >
                <Text
                  numberOfLines={2}
                  style={[
                    styles.detail__textTab,
                    menu === e.key && btnActive,
                    {
                      fontSize: i18n.language === "pt-BR" ? 20 : 24,
                      height: 48,
                    },
                  ]}
                >
                  {t(e.key)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.info__scrollContent}>
            {menu === "About" && <About item={item} />}
            {menu === "Base Stats" && <Stats item={item} />}
            {menu === "Moves" && <Moves item={item} />}
          </View>
        </SafeAreaView>
      </View>
    </SafeAreaView>
  );
}
