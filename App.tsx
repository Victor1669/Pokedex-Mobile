import { View, StatusBar } from "react-native";
import { Provider } from "react-redux";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import store from "./store/store";

import Pokedex from "./features/pokedex/pokedexContainer";
import PokemonDetails from "./features/pokemonDetails/pokemonDetailsContainer";
import PokeBag from "./features/pokebag/pokeBagContainer";

import LanguagePicker from "./ui/LanguagePicker";

import styles from "./assets/styles";

import "./features/translate/i18n";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <View style={styles.container}>
        <LanguagePicker />
        <StatusBar
          animated={true}
          backgroundColor="transparent"
          barStyle="dark-content"
        />
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Pokedex" component={Pokedex} />
            <Stack.Screen name="PokemonDetails" component={PokemonDetails} />
            <Stack.Screen name="PokeBag" component={PokeBag} />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </Provider>
  );
}
