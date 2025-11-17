import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Header() {
    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />

            <View style={styles.points}>
                <Text style={styles.pointsText}>200 pts</Text>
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
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    logo: {
        width: 120,
        height: 40,
    },
    points: {
        backgroundColor: '#1A5D7A',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 8,
    },
    pointsText: {
        color: 'white',
        fontWeight: '600',
    },
});
