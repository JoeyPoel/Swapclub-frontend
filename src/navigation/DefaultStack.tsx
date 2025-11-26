import AppHeader from "@/src/components/Header";
import { useTheme } from '@/src/theme/ThemeContext';
import AppPreferencesScreen from '@/src/screens/AppPreferencesScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import DetailScreen from "../screens/DetailScreen";

const Stack = createNativeStackNavigator();

export default function DefaultStack({ screen: ScreenComponent, name }: any) {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name={name}
        component={ScreenComponent}
      />

      {name === 'Profile' && (
        <Stack.Screen
          name="AppPreferences"
          component={AppPreferencesScreen}
        />
      )} 

      {name === 'Catalog' && (
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
        />
      )}
    </Stack.Navigator>
  );
}

 