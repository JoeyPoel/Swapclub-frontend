import {JSX} from "react/jsx-runtime";
import {StyleSheet, View, Text, ActivityIndicator} from "react-native";
import {useTheme} from "@/src/theme/ThemeContext";
import QRCode from "react-native-qrcode-svg";
import BackButton from "@/src/components/BackButton";
import { LinearGradient } from 'expo-linear-gradient';
import {useAuth} from "@/src/components/AuthProvider";
import {useWalletPoints} from "@/src/hooks/useWalletPoints";
import {formatMemberSince} from "@/src/utils/date";
import React from "react";

export default function WalletPassScreen(): JSX.Element {
    const { theme, mode } = useTheme();
    const styles = createStyles(theme);
    const { customer, loaded, isLoggedIn } = useAuth();
    const { points } = useWalletPoints()

    function formatNameCredentials(name: string): string {
        // Regex used for trimming spaces, tabs and other characters.
        const names: string[] = name.trim().split(/\s+/);

        if (names.length === 0) return "";

        const firstLetter: string = names[0][0] ?? "";
        const lastLetter: string = names.length > 1 ? names[names.length - 1][0] : "";
        return (firstLetter + lastLetter).toUpperCase();
    }

    if (!loaded) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    if (!isLoggedIn || !customer) {
        return (
            <View style={styles.center}>
                <Text>You must be logged in</Text>
            </View>
        );
    }

    const name: string = customer.customerName;

    console.log(customer.dateCreated);

    return (
        <LinearGradient
            colors={[theme.colors.primaryGradient, theme.colors.secondaryGradient]}
            style={styles.container}
        >
            <BackButton color={theme.colors.onGradientBackground}/>

            <View style={styles.sectionTop}>
                <Text style={styles.title}>TheSwapClub</Text>
                <Text style={styles.subtitle}>Member Pass</Text>
            </View>

            <View style={styles.sectionMain}>
                <View style={styles.nameCredentials}>
                    <Text style={styles.credText}>{formatNameCredentials(customer.customerName)}</Text>
                </View>

                <Text style={styles.name}>{name}</Text>

                <View style={styles.qrWrapper}>
                    <QRCode
                        value="z9y8x7w6-v5u4-t3s2-r1q0-p9o8n7m6l5k4"
                        size={220}
                        backgroundColor="transparent"
                        ecl="H"
                        color={theme.colors.text}
                        logo={theme.mode == "light" ? require("@/assets/images/logo_light.svg") : require("@/assets/images/logo_dark.svg")}
                        logoSize={35}
                        logoBackgroundColor={"#fff"}
                        logoBorderRadius={30}
                    />
                </View>

                <View style={styles.infoRow}>
                    <View style={styles.infoColumn}>
                        <Text style={[styles.label, {color: theme.colors.pointsBackground}]}>Points Balance</Text>
                        <Text style={styles.value}>{points}</Text>
                    </View>

                    <View style={styles.infoColumn}>
                        <Text style={[styles.label, {color: theme.colors.primary}]}>Member Since</Text>
                        <Text style={styles.value}>{formatMemberSince(customer.dateCreated)}</Text>
                    </View>
                </View>
            </View>
        </LinearGradient>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        color: theme.colors.text,
        fontWeight: "700",
        fontSize: 22,
    },
    sectionTop: {
        marginBottom: 20,
        alignItems: "center",
        gap: 5
    },
    sectionMain: {
        marginTop: 30,
        alignItems: "center",
        borderColor: theme.colors.primary,
        backgroundColor: theme.colors.cardBackground,
        borderWidth: theme.mode == "light" ? 0 : 1,
        borderRadius: 20,
        padding: 30,
        shadowColor: theme.mode == "light" ? "#000" : "#fff",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    subtitle: {
        color: theme.colors.text,
        fontSize: 16,
    },
    name: {
        color: theme.colors.text,
        fontWeight: "600",
        fontSize: 18,
        marginTop: 15
    },
    nameCredentials: {
        position: "absolute",
        top: -35,
        backgroundColor: theme.colors.profilePicture,
        aspectRatio: 1,
        height: 68,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: theme.colors.primary,
    },
    credText: {
        color: theme.colors.profilePictureText,
        fontWeight: "600",
        fontSize: 18,
    },
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "100%",
    },
    infoColumn: {
        alignItems: "center",
        flexDirection: "column",
    },
    label: {
        color: theme.colors.lightText,
        fontSize: 14,
    },
    value: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: "500",
        marginTop: 4,
    },
    qrWrapper: {
        margin: 20,
        shadowColor: theme.mode == "light" ? "#F8F9FA" : "#000",
        shadowOffset: { width: 5, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    }
});