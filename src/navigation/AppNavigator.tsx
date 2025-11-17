import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from './HomeStack';
//import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import EventsScreen from "@/src/screens/EventsScreen";
import InfoScreen from "@/src/screens/InfoScreen";
import ProfileScreen from "@/src/screens/ProfileScreen";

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
                        case 'Catalog':
                            iconName = 'bag-outline';
                            break;
                        case 'Events':
                            iconName = 'calendar-outline';
                            break;
                        case 'Info':
                            iconName = 'information-circle-outline';
                            break;
                        case 'Profile':
                            iconName = 'person-outline';
                            break;
                        default:
                            iconName = 'help-outline';
                    }
                    return <Ionicons name={iconName as any} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Catalog" component={HomeStack} />
            <Tab.Screen name="Events" component={EventsScreen} />
            <Tab.Screen name="Info" component={InfoScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}
