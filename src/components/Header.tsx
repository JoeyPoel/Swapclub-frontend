import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { CoinsIcon } from "lucide-react-native";
import { useNavigation } from '@react-navigation/native';
import {Button} from "react-native-paper";


/**
 * Header component which displays the logo of app and the current points of the app.
 * TODO: Make points dynamic and load them from current user.
 */

export default function Header() {
    const navigator = useNavigation();
    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />
            <Button style={styles.walletButton}  mode="text" onPress={() => navigator.navigate("profile") }>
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
        height: 60,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 0.3,
        borderBottomColor: '#333',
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
        marginRight: -10
    }
});
