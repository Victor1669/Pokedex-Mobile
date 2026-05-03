import { StyleSheet, Platform } from "react-native";

export default StyleSheet.create({
  pokedexContainer: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingVertical: 60,
  },
  logo: {
    width: "45%",
    height: 60,
    resizeMode: "cover",
    marginHorizontal: "auto",
    marginBottom: 40,
  },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 20,
    marginHorizontal: 10,
  },
  flatListContentContainer: {
    paddingHorizontal: 5,
    marginTop: Platform.OS === "android" ? 5 : 0,
  },
  card: {
    flex: 1,
    height: 140,
  },
  card__spacing: {
    flex: 1,
    padding: 5,
  },
  card__imagePokemon: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 90,
    height: 90,
  },
  bgStyles: {
    flex: 1,
    borderRadius: 15,
    padding: 10,
  },
  type__badge: {
    backgroundColor: "#fff",
    opacity: 0.2,
    borderRadius: 15,
    alignSelf: "baseline",
    margin: 5,
  },
  type__text: {
    color: "black",
    padding: 5,
    fontWeight: "bold",
  },
  pokemonName: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },
  emptyContainer: {
    height: 100,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#000",
    fontSize: 32,
  },
});
