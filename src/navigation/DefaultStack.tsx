import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {JSX} from "react/jsx-runtime";
import DetailScreen from '../screens/DetailScreen';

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
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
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
        </Stack.Navigator>
    );
}
