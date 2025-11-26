import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { useTheme } from '@/src/theme/ThemeContext';

import CatalogScreen from '@/src/screens/CatalogScreen';
import EventsScreen from '@/src/screens/EventsScreen';
import InfoScreen from '@/src/screens/InfoScreen';
import ProfileScreen from '@/src/screens/ProfileScreen';

import DefaultStack from './DefaultStack';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.secondary,
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.secondary,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: string;
          switch (route.name) {
            case 'catalog': iconName = 'albums-outline'; break;
            case 'events': iconName = 'calendar-outline'; break;
            case 'info': iconName = 'information-circle-outline'; break;
            case 'profile': iconName = 'person-outline'; break;
            default: iconName = 'ellipse-outline';
          }
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >

      <Tab.Screen
        name="catalog"
        children={() => <DefaultStack name="Catalog" screen={CatalogScreen} />}
        options={{ tabBarLabel: 'Catalog' }}
      />

      <Tab.Screen
        name="events"
        children={() => <DefaultStack name="Events" screen={EventsScreen} />}
        options={{ tabBarLabel: 'Events' }}
      />

      <Tab.Screen
        name="info"
        children={() => <DefaultStack name="Info" screen={InfoScreen} />}
        options={{ tabBarLabel: 'Info' }}
      />

      <Tab.Screen
        name="profile"
        children={() => <DefaultStack name="Profile" screen={ProfileScreen} />}
        options={{ tabBarLabel: 'Profile' }}
      />

    </Tab.Navigator>
  );
}
