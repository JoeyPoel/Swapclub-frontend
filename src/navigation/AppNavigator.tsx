import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DefaultStack from './DefaultStack';
import { Ionicons } from '@expo/vector-icons';
import EventsScreen from "@/src/screens/EventsScreen";
import InfoScreen from "@/src/screens/InfoScreen";
import ProfileScreen from "@/src/screens/ProfileScreen";
import CatalogScreen from "@/src/screens/CatalogScreen";
import { getIconName, TabName } from "@/src/theme/icons";
import Header from "@/src/components/Header"; // Import Header

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                header: () => <Header />,
                safeAreaInsets: { top: 0 },
                tabBarActiveTintColor: '#1A5D7A',
                tabBarInactiveTintColor: '#717182',
                tabBarIcon: ({ color, size, focused }) => {
                    const tab: TabName = route.name as TabName;
                    const iconName: string = getIconName(tab, focused);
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