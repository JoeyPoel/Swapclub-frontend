import { useTheme } from '@/src/theme/ThemeContext';
import { CoinsIcon } from "lucide-react-native";
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { JSX } from "react/jsx-runtime";

/**
 * Header component which displays the logo of app and the current points of the app.
 * TODO: Make points dynamic and load them from current user.
 */
export default function Header(): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />

            <View style={styles.points}>
                <CoinsIcon color={theme.colors.pointsText} width={16} height={16} />

                <Text style={styles.pointsText}>200</Text>
            </View>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        height: 60,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: theme.colors.dropdownBorder,
        backgroundColor: theme.colors.background,
    },
    logo: {
        width: 40,
        height: 40,
        tintColor: theme.colors.primary,
    },
    points: {
        flexDirection: 'row',
        backgroundColor: theme.colors.pointsBackground,
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 20,
        gap: 10,
    },
    pointsText: {
        color: theme.colors.pointsText,
        fontWeight: '600',
    },
});
