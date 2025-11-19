import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DefaultStack from './DefaultStack';
//import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import EventsScreen from "@/src/screens/EventsScreen";
import InfoScreen from "@/src/screens/InfoScreen";
import ProfileScreen from "@/src/screens/ProfileScreen";
import CatalogScreen from "@/src/screens/CatalogScreen";
import DetailScreen from '../screens/DetailScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#1A5D7A',
                tabBarInactiveTintColor: '#717182',
                tabBarIcon: ({ color, size }) => {
                    let iconName: string;
                    switch (route.name) {
                        case 'catalog':
                            iconName = 'bag-outline';
                            break;
                        case 'detail':
                            iconName = 'bag-outline';
                            break;
                        case 'events':
                            iconName = 'calendar-outline';
                            break;
                        case 'info':
                            iconName = 'information-circle-outline';
                            break;
                        case 'profile':
                            iconName = 'person-outline';
                            break;
                        default:
                            iconName = 'help-outline';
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
                name="detail"
                children={() => <DefaultStack name="Detail" screen={DetailScreen} />}
                options={{ tabBarLabel: 'Detail' }}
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
