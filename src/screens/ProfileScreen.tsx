import React from 'react';
import { NavigationContainer } from "@react-navigation/native"
import { View, Text, StyleSheet } from 'react-native';
import Wallet from "@/src/components/Wallet";


export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Wallet/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
});