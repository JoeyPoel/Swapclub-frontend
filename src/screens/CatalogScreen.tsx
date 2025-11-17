import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CatalogCard from '../components/CatalogCard';

export default function CatalogScreen() {
    return (
        <View style={styles.container}>
            <CatalogCard></CatalogCard>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});