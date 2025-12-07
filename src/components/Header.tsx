import { useTheme } from '@/src/theme/ThemeContext';
import React, {useState} from 'react';
import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import { CoinsIcon } from "lucide-react-native";
import {JSX} from "react/jsx-runtime";
import {router} from "expo-router";
import {Routes} from "@/src/routes/routes";
import { useWalletPoints } from "@/src/hooks/useWalletPoints";
import { useAuth } from "@/src/components/AuthProvider";


/**
 * Header component which displays the logo of app and the current points of the app.
 * TODO: Make points dynamic and load them from current user.
 */

export default function Header(): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { isLoggedIn, token } = useAuth();



    const { points } = useWalletPoints();
    console.log("Header render, token:", token, "points:", points);


    return (
        <View style={[styles.container]} >
            <Image
                source={require('@/assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
                tintColor={theme.colors.primary}
            />
            <Pressable onPress={() => router.push(Routes.PROFILE)}>
                {isLoggedIn ? (
                    <View style={styles.points}>
                        <CoinsIcon color={theme.colors.pointsText} width={16} height={16} />
                        <Text style={styles.pointsText}>
                            {points !== null ? points.toString() : "..."}
                        </Text>
                    </View>
                ) : (
                    <View style={styles.loginBox}>
                        <Text style={styles.loginText}>Login</Text>
                    </View>
                )}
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
    loginBox: {
        backgroundColor: theme.colors.primary,
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
    },
    loginText: {
        color: theme.colors.background,
        fontWeight: '600',
    },
});
