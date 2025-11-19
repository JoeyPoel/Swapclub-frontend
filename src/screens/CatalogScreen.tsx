import React from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import CatalogCard from '../components/CatalogCard';

export default function CatalogScreen() {
    return (
        <View style={styles.container}>
            <CatalogCard />
            <View style={{ marginTop: 16 }}>
                <Button
                    title="View Catalog"
                    onPress={() => Alert.alert('Catalog', 'Buttorn pressed')}
                />
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});