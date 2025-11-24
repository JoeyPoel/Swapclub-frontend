import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { darkTheme } from '../theme/theme';
import { useTheme } from '../theme/ThemeContext';

export default function AppPreferencesScreen() {
    const { theme, toggleTheme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <Text style={styles.header}>App Preferences</Text>

            {/* Dark Mode Toggle */}
            <View style={styles.preferenceItem}>
                <Text style={styles.preferenceText}>Dark Mode</Text>
                <Switch value={theme === darkTheme} onValueChange={toggleTheme} />
            </View>

        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background
    },
    header: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 16,
        color: theme.colors.text
    },
    preferenceItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.dropdownBorder || '#ccc',
        marginBottom: 12,
    },
    preferenceText: {
        fontSize: 16,
        color: theme.colors.text
    },
});
