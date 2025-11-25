import React from 'react';
import { View, Text, Image, StyleSheet, Platform  } from 'react-native';
import { CoinsIcon } from "lucide-react-native";
import { Button } from "react-native-paper";
import { useNavigation } from '@react-navigation/native'; // Import the hook
import type { StackNavigationProp } from '@react-navigation/stack';
import {JSX} from "react/jsx-runtime";
import {SafeAreaView} from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";


type RootStackParamList = {
    profile: undefined;
    // add other routes if needed
};
/**
 * Header component which displays the logo of app and the current points of the app.
 * TODO: Make points dynamic and load them from current user.
 */

export default function Header(): JSX.Element {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>(); // Use the hook to get the navigation object
    const insets = useSafeAreaInsets();
    return (

        <View style={[styles.container, {paddingTop: Platform.OS === "android" ? insets.top : 0}]} >
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />
            <Button
                style={styles.walletButton}
                mode="text"
                onPress={() => navigation.navigate("profile")} // Use the navigation object
            >
                <View style={styles.points}>
                    <CoinsIcon color="orange" width={16} height={16} />
                    <Text style={styles.pointsText}>200</Text>
                </View>
            </Button>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 0,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
        backgroundColor: '#fff',
        minHeight: 60 // optioneel, minimum hoogte
    },
    logo: {
        width: 40,
        height: 40,
    },
    points: {
        flexDirection: 'row',
        backgroundColor: '#1A5D7A',
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 20,
        gap: 10,
    },
    pointsText: {
        color: 'white',
        fontWeight: '600',
    },
    walletButton: {
        marginRight: -10,
    },
});
