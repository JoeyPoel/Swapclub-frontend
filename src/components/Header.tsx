import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { CoinsIcon } from "lucide-react-native";
import {JSX} from "react/jsx-runtime";

/**
 * Header component which displays the logo of app and the current points of the app.
 * TODO: Make points dynamic and load them from current user.
 */
export default function Header(): JSX.Element {
    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />

            <View style={styles.points}>
                <CoinsIcon color="orange" width={16} height={16} />

                <Text style={styles.pointsText}>200</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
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
});
