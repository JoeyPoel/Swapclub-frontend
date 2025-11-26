import AppHeader from "@/src/components/Header";
import { useTheme } from '@/src/theme/ThemeContext';
import AppPreferencesScreen from '@/src/screens/AppPreferencesScreen';
import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaView } from "react-native-safe-area-context";


const Stack = createNativeStackNavigator();

export default function DefaultStack({ screen: ScreenComponent, name }: any) {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        header: () => {
          return (
            <SafeAreaView edges={['top']} style={{ backgroundColor: theme.colors.background }}>
              <AppHeader />
            </SafeAreaView>
          );
        },
        headerShown: true,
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
          options={{
            header: () => {
              return (
                <SafeAreaView edges={['top']} style={{ backgroundColor: theme.colors.background }}>
                  <AppHeader
                  />
                </SafeAreaView>
              );
            },
          }}
        />
      )}

    </Stack.Navigator>
  );
}
