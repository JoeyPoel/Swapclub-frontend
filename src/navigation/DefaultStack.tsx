import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { JSX } from "react/jsx-runtime";
import AppPreferencesScreen from '../screens/AppPreferencesScreen';
import DetailScreen from '../screens/DetailScreen';
import { useTheme } from '../theme/ThemeContext';

const Stack = createNativeStackNavigator();

interface Props {
    screen: React.ComponentType;
    name: string;
}

/**
 * DefaultStack is a reusable stack navigator wrapper for any screen.
 * @param ScreenComponent the screen component to render inside the stack.
 * @param name the name of the screen (used by React Navigation).
 */
export default function DefaultStack({ screen, name }: Props): JSX.Element {
    const { theme } = useTheme();

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: theme.colors.background }
            }}
        >
            <Stack.Screen
                name={name}
                component={screen}
            />

            <Stack.Screen
                name="Detail"
                component={DetailScreen}
                options={{ title: 'Detail' }}
            />

            {name === 'Profile' && (
                <Stack.Screen
                    name="AppPreferences"
                    component={AppPreferencesScreen}
                    options={{ title: 'App Preferences' }}
                />
            )}
        </Stack.Navigator>
    );
}
