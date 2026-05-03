import { StyleSheet } from "react-native";

export default StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: "gray",
  },
  backButton: {
    width: "40%",
    alignSelf: "center",
    borderRadius: 10,
    padding: 10,
    zIndex: 2,
    backgroundColor: "gray",
    marginBottom: 20,
  },
  backButtonText: {
    textAlign: "center",
    color: "#fff",
  },
});
