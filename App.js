import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";

import Home from "./components/Home";
import MoviesList from "./components/MoviesList";
import MovieDetails from "./components/MovieDetails";
import About from "./components/About";
import LoginForm from "./components/LoginForm";
import TodoApp from "./components/todo/TodoApp";
import FavoritesScreen from "./components/FavoritesScreen";    
import { Provider } from "react-redux";
import store from "./store";
import ProfileScreen from "./components/HeaderSection";

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

function MoviesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Movies" component={MoviesList} />
      <Stack.Screen name="Movie Details" component={MovieDetails} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Drawer.Navigator initialRouteName="Home">
          <Drawer.Screen name="Home" component={Home} />
          <Drawer.Screen name="Movies" component={MoviesStack} />
          <Drawer.Screen name="Favorites" component={FavoritesScreen} />
          <Drawer.Screen name="About" component={About} />
          <Drawer.Screen name="Login" component={LoginForm} />
          <Drawer.Screen name="Todo" component={TodoApp} />
          <Drawer.Screen name="For Me" component={ProfileScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
