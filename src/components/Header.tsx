import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import { CoinsIcon } from "lucide-react-native";
import { useNavigation } from '@react-navigation/native'; // Import the hook
import {JSX} from "react/jsx-runtime";
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
    profile: undefined;
    // add other routes if needed
};
/**
 * Header component which displays the logo of app and the current points of the app.
 * TODO: Make points dynamic and load them from current user.
 */

export default function Header(): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>(); // Use the hook to get the navigation object
    return (
        <View style={[styles.container]} >
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />
            <Pressable
                onPress={(): void => navigation.navigate("profile")} // Use the navigation object
            >
                <View style={styles.points}>
                    <CoinsIcon color={theme.colors.pointsText}width={16} height={16} />
                    <Text style={styles.pointsText}>200</Text>
                </View>
            </Pressable>
        </View>

    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        paddingTop: 0,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: StyleSheet.hairlineWidth,
        minHeight: 50, // optioneel, minimum hoogte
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
