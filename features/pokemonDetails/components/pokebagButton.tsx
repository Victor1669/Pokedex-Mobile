import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { RootState, AppDispatch } from "../../../store/store";
import { addPokebag, deletePokebag } from "../../../store/action";
import { Pokemon } from "../../../Types/PokemonTypes";

interface Props {
  item: Pokemon;
  pokemonColor: string;
}

export default function PokeBagButton({ item, pokemonColor }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const pokebag = useSelector((state: RootState) => state.pokebag);
  const { t } = useTranslation();

  const isInBag = pokebag.some((p) => p.id === item.id);

  const handlePress = () => {
    if (isInBag) {
      dispatch(deletePokebag({ id: item.id }));
    } else {
      dispatch(addPokebag(item));
    }
  };

  return (
    <TouchableOpacity
      style={{
        backgroundColor: isInBag ? "#FF4136" : pokemonColor,
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        top: -30,
      }}
      onPress={handlePress}
    >
      <Text style={{ color: "#000", fontWeight: "bold", fontSize: 16 }}>
        {t(isInBag ? "Remove from Pokebag" : "Add to Pokebag")}
      </Text>
    </TouchableOpacity>
  );
}
