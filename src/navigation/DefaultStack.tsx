import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Header from "@/src/components/Header";
import {SafeAreaView} from "react-native-safe-area-context";
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function DefaultStack({ screen: ScreenComponent, name }: any) {
    return (
        <Stack.Navigator
            screenOptions={{
                header: () => (
                    <SafeAreaView edges={['top']}>
                        <Header />
                    </SafeAreaView>
                ),
                headerShown: false
            }}
        >
            <Stack.Screen
                name={name}
                component={ScreenComponent}
            />
            
             <Stack.Screen
                name="Detail"
                component={DetailScreen}
                options={{ title: 'Detail' }}
            />
        </Stack.Navigator>
    );
}
