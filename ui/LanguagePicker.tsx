import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";

export default function LanguagePicker() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLanguage = i18n.language === "pt-BR" ? "en" : "pt-BR";
    i18n.changeLanguage(nextLanguage);
    [1];
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={toggleLanguage}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.toggle,
          i18n.language === "en" ? styles.toggleRight : styles.toggleLeft,
        ]}
      />
      <Text style={styles.label}>PT</Text>
      <Text style={styles.label}>EN</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 2,
    flexDirection: "row",
    backgroundColor: "#ccc",
    borderRadius: 20,
    padding: 4,
    width: 80,
    height: 35,
    justifyContent: "space-around",
    alignItems: "center",
  },
  toggle: {
    position: "absolute",
    width: 35,
    height: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
  },
  toggleLeft: {
    left: 4,
  },
  toggleRight: {
    right: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
  },
});
