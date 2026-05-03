import React, { useRef } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";

interface Props {
  setBagLayout: (layout: { x: number; width: number }) => void;
  isOver: boolean;
}

export default function PokeBagLink({ setBagLayout, isOver }: Props) {
  const navigation = useNavigation<any>();
  const viewRef = useRef<any>(null);

  const handleLayout = () => {
    viewRef.current?.measureInWindow((x: number, y: number, width: number) => {
      setBagLayout({ x, width });
    });
  };

  return (
    <Pressable
      ref={viewRef}
      onLayout={handleLayout}
      onPress={() => navigation.navigate("PokeBag")}
      style={[Styles.container, isOver && { backgroundColor: "green" }]}
    >
      <Text style={[Styles.text, isOver && { color: "white" }]}>PokeBag</Text>
    </Pressable>
  );
}

const Styles = StyleSheet.create({
  container: {
    backgroundColor: "lightgrey",
    width: "60%",
    padding: 10,
    borderRadius: 15,
    zIndex: 5,
    position: "absolute",
    top: 10,
    alignSelf: "center",
  },
  text: {
    textAlign: "center",
    fontWeight: "bold",
  },
});
