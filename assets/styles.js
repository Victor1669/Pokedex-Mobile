import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  content: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  button: {
    borderRadius: 15,
    left: 5,
    right: 5,
    color: "gray",
  },
  navbar__container: {
    padding: 10,
    paddingBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  text__navbar: {
    fontSize: 20,
  },
  text__title: {
    fontSize: 50,
    margin: 10,
    marginBottom: 15,
    fontWeight: "bold",
    color: "gray",
  },
});
