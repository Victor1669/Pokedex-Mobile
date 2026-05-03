import { StyleSheet, Dimensions } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
  },
  header__container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  types__container: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginLeft: 20,
    marginRight: 30,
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
    fontSize: 20,
    marginLeft: 10,
    marginRight: 10,
  },
  id__container: {
    paddingRight: 20,
  },
  id__text: {
    color: "#fff",
    opacity: 0.8,
    fontWeight: "bold",
    fontSize: 40,
  },
  image__container: {
    alignItems: "center",
    elevation: 5,
  },
  container__moves: {
    top: 260,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    flex: 1,
    paddingTop: 40,
    paddingBottom: 280,
  },
  detail__containerInfo: {
    flex: 1,
    paddingHorizontal: 10,
  },
  detail__listTab: {
    flexDirection: "row",
    alignSelf: "center",
    marginBottom: 20,
  },
  detail__btnTab: {
    width: Dimensions.get("window").width / 3,
    flexDirection: "row",
    borderBottomColor: "gray",
    borderBottomWidth: 0.5,
    padding: 10,
    justifyContent: "center",
  },
  detail__textTab: {
    color: "gray",
    fontWeight: "bold",
  },
  text__titleDetail: {
    fontSize: 50,
    margin: 20,
    marginBottom: 10,
    fontWeight: "bold",
    color: "#fff",
  },
  detail__imagePokemon: {
    height: 200,
    width: 200,
    position: "absolute",
    top: 20,
  },
  info__scrollContent: {
    paddingBottom: 75,
  },
  about__container: {
    padding: 20,
    paddingBottom: 30,
  },
  about__row: {
    flexDirection: "row",
  },
  about__title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    marginLeft: 30,
    color: "grey",
    opacity: 0.7,
    width: 120,
  },
  about__text: {
    fontSize: 20,
  },
  container__stats: {
    paddingBottom: 30,
  },
  stats__row: {
    flexDirection: "row",
    marginBottom: 20,
  },
  stats__title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    marginLeft: 30,
    color: "grey",
    opacity: 0.7,
    width: 120,
  },
  stats__value: {
    fontSize: 20,
    width: 50,
  },
  stats__barContainer: {
    width: 130,
    alignContent: "center",
    paddingTop: 10,
  },
  moves__container: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 10,
    paddingBottom: 30,
  },
  move__badge: {
    borderRadius: 10,
    margin: 5,
    padding: 10,
  },
  move__text: {
    color: "#fff",
    fontWeight: "bold",
  },
});
