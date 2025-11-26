import CatalogScreen from "@/src/screens/CatalogScreen";
import EventsScreen from "@/src/screens/EventsScreen";
import InfoScreen from "@/src/screens/InfoScreen";
import ProfileScreen from "@/src/screens/ProfileScreen";
import CatalogScreen from "@/src/screens/CatalogScreen";
import Header from "@/src/components/Header"; // Import Header
import {getIconName, TabName} from "@/src/theme/icons";
import {JSX} from "react/jsx-runtime";
import {Platform} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getIconName, TabName } from "@/src/theme/icons";
import { useTheme } from '@/src/theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { JSX } from "react/jsx-runtime";
import DefaultStack from './DefaultStack';

const Tab = createBottomTabNavigator();

export default function AppNavigator(): JSX.Element {
    const insets = useSafeAreaInsets();

    const { theme } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                header: () => <Header />,
                headerShown: false,
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.secondary,
                tabBarStyle: {
                    backgroundColor: theme.colors.background,
                    borderTopColor: theme.colors.dropdownBorder,
                },
                tabBarIcon: ({ color, size, focused }) => {
                    const tab: TabName = route.name as TabName;
                    const iconName: string = getIconName(tab, focused);
                    return <Ionicons name={iconName as any} size={size} color={color} />;
                },
                tabBarStyle: {
                    height:
                        Platform.OS === "android"
                            ? 50 + insets.bottom   // Android → extra safe area
                            : 50,                  // iOS → doesn't need safe area
                    paddingBottom:
                        Platform.OS === "android" ? insets.bottom : 0,
                },


                tabBarSafeAreaInsets: { bottom: 0 }

            })}
        >
            <Tab.Screen
                name="catalog"
                listeners={({ navigation }) => ({
                    tabPress: e => {
                        if (navigation.isFocused()) {
                            e.preventDefault();
                            navigation.reset({
                                index: 0,
                                routes: [{ name: "catalog" }],
                            });
                        }
                    },
                })}
                children={() => <DefaultStack name="Catalog" screen={CatalogScreen} />}
                options={{ tabBarLabel: 'Catalog' }}
            />

            <Tab.Screen
                name="events"
                listeners={({ navigation }) => ({
                    tabPress: e => {
                        if (navigation.isFocused()) {
                            e.preventDefault();
                            navigation.reset({
                                index: 0,
                                routes: [{ name: "events" }],
                            });
                        }
                    },
                })}
                children={() => <DefaultStack name="Events" screen={EventsScreen} />}
                options={{ tabBarLabel: 'Events' }}
            />

            <Tab.Screen
                name="info"
                listeners={({ navigation }) => ({
                    tabPress: e => {
                        if (navigation.isFocused()) {
                            e.preventDefault();
                            navigation.reset({
                                index: 0,
                                routes: [{ name: "info" }],
                            });
                        }
                    },
                })}
                children={() => <DefaultStack name="Info" screen={InfoScreen} />}
                options={{ tabBarLabel: 'Info' }}
            />

            <Tab.Screen
                name="profile"
                listeners={({ navigation }) => ({
                    tabPress: e => {
                        if (navigation.isFocused()) {
                            e.preventDefault();
                            navigation.reset({
                                index: 0,
                                routes: [{ name: "profile" }],
                            });
                        }
                    },
                })}
                children={() => <DefaultStack name="Profile" screen={ProfileScreen} />}
                options={{ tabBarLabel: 'Profile' }}
            />
        </Tab.Navigator>
    );
}
