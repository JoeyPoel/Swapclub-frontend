import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Header from "@/src/components/Header";
import {SafeAreaView} from "react-native-safe-area-context";

const Stack = createNativeStackNavigator();

/**
 * DefaultStack is a reusable stack navigator wrapper for any screen.
 * Automatically adds a shared header component at the top of the screen.
 * @param ScreenComponent the screen component to render inside the stack.
 * @param name the name of the screen (used by React Navigation).
 */
export default function DefaultStack({ screen: ScreenComponent, name }: any) {
    return (
        <Stack.Navigator
            screenOptions={{
                header: () => (
                    <SafeAreaView edges={['top']}>
                        <Header />
                    </SafeAreaView>
                ),
                headerShown: true
            }}
        >
            <Stack.Screen
                name={name}
                component={ScreenComponent}
            />
        </Stack.Navigator>
    );
}
