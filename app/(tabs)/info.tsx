import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function InfoScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Info Screen</Text>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background
    },
    text: {
        color: theme.colors.text
    }
});