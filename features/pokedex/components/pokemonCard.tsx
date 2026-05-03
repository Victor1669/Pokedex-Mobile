import React, {
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import {
  Text,
  View,
  Image,
  TouchableWithoutFeedback,
  Animated,
  PanResponder,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { pokemonColors, addPokebag } from "../../../store/action";
import { Pokemon } from "../../../Types/PokemonTypes";
import { AppDispatch } from "../../../store/store";
import styles from "../pokedex.css";
import { useTranslation } from "react-i18next";

interface Props {
  pokemon: Pokemon;
  setScrollEnabled?: (enabled: boolean) => void;
  bagLayout?: { x: number; width: number } | null;
  setIsOverBag?: (over: boolean) => void;
  onDragStart?: (id: number) => void;
}

export interface PokemonCardHandle {
  handleReleaseCard: () => void;
}

const PokemonCard = forwardRef<PokemonCardHandle, Props>((props, ref) => {
  const { pokemon, setScrollEnabled, bagLayout, setIsOverBag, onDragStart } =
    props;
  const navigation = useNavigation<any>();
  const dispatch = useDispatch<AppDispatch>();
  const pokemonColor =
    pokemonColors[pokemon.type as keyof typeof pokemonColors];
  const bgStyles = { backgroundColor: pokemonColor, ...styles.bgStyles };

  const { t } = useTranslation();

  const isDraggableRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const isOverBagRef = useRef(false);
  const pan = useRef(new Animated.ValueXY()).current;

  useImperativeHandle(ref, () => ({
    handleReleaseCard,
  }));

  function handleReleaseCard() {
    if (!setIsOverBag || !setScrollEnabled) return;

    if (isOverBagRef.current) {
      dispatch(addPokebag(pokemon));
    }

    pan.flattenOffset();
    setScrollEnabled(true);
    setIsOverBag(false);
    isOverBagRef.current = false;
    isDraggableRef.current = false;
    setIsDragging(false);

    Animated.spring(pan, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  }

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => isDraggableRef.current,
      onPanResponderGrant: () => {
        if (!setScrollEnabled) return;
        onDragStart?.(pokemon.id);
        setScrollEnabled(false);
        pan.setOffset({ x: (pan.x as any)._value, y: (pan.y as any)._value });
      },
      onPanResponderMove: (e, gestureState) => {
        if (!setIsOverBag) return;
        const ALTURA_FIXA_TELA = 345;
        Animated.event([null, { dx: pan.x, dy: pan.y }], {
          useNativeDriver: false,
        })(e, gestureState);

        if (bagLayout) {
          const { moveX, moveY } = gestureState;
          const TOLERANCIA_X = 30;
          const isOver =
            moveY < ALTURA_FIXA_TELA &&
            moveX >= bagLayout.x - TOLERANCIA_X &&
            moveX <= bagLayout.x + bagLayout.width + TOLERANCIA_X;
          isOverBagRef.current = isOver;
          setIsOverBag(isOver);
        }
      },
      onPanResponderRelease: handleReleaseCard,
    }),
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.card,
        {
          transform: pan.getTranslateTransform(),
          zIndex: isDragging ? 999 : 1,
        },
      ]}
    >
      <TouchableWithoutFeedback
        onPress={() =>
          !isDragging && navigation.navigate("PokemonDetails", pokemon)
        }
        onLongPress={() => {
          isDraggableRef.current = true;
          setIsDragging(true);
        }}
      >
        <View style={styles.card__spacing}>
          <View style={bgStyles}>
            <Text style={styles.pokemonName}>{pokemon.name}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {pokemon.types.map((type: any, idx: number) => (
                <View key={idx} style={styles.type__badge}>
                  <Text style={styles.type__text}>{t(type.type.name)}</Text>
                </View>
              ))}
            </View>
            <Image
              style={styles.card__imagePokemon}
              source={{ uri: pokemon.imgUrl }}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Animated.View>
  );
});

export default PokemonCard;
