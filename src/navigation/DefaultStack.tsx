import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

/**
 * DefaultStack is a reusable stack navigator wrapper for any screen.
 * @param ScreenComponent the screen component to render inside the stack.
 * @param name the name of the screen (used by React Navigation).
 */
export default function DefaultStack({ screen: ScreenComponent, name }: any) {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen
                name={name}
                component={ScreenComponent}
            />
        </Stack.Navigator>
    );
}
