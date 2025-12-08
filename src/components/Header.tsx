import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import { CoinsIcon } from "lucide-react-native";
import {JSX} from "react/jsx-runtime";
import {router} from "expo-router";
import {Routes} from "@/src/routes/routes";
import { useWalletPoints } from "@/src/hooks/useWalletPoints";


/**
 * Header component which displays the logo of app and the current points of the app.
 * TODO: Make points dynamic and load them from current user.
 */

export default function Header(): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    const { points } = useWalletPoints("5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e");


    return (
        <View style={[styles.container]} >
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
                tintColor={theme.colors.primary}
            />
            <Pressable
                onPress={(): void => router.push(Routes.PROFILE)}
            >
                <View style={styles.points}>
                    <CoinsIcon color={theme.colors.points} width={16} height={16} />
                    <Text style={styles.pointsBackground}>{points !== null ? points.toString() : "..."}</Text>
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
    },
    points: {
        flexDirection: 'row',
        borderColor: theme.colors.points,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 20,
        gap: 10,
    },
    pointsBackground: {
        color: theme.colors.points,
        fontWeight: '600',
    },
});
