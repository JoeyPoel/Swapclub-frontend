import { useAuth } from "@/src/components/AuthProvider";
import WalletStatistic from "@/src/components/wallet/WalletStatistic";
import { useWallet } from "@/src/hooks/useWallet";
import { Routes } from "@/src/routes/routes";
import { useTheme } from '@/src/theme/ThemeContext';
import { router } from "expo-router";
import { CoinsIcon, PackageIcon, TrendingDownIcon, TrendingUpIcon, WalletIcon } from "lucide-react-native";
import * as React from 'react';
import { Pressable, StyleSheet, View } from "react-native";
import { Card, Text } from 'react-native-paper';

const MyWallet = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { customer } = useAuth();
    const { walletStats } = useWallet();

    return (
        <Card style={styles.card}>
            <View style={styles.row}>
                <WalletIcon size={20} color={theme.colors.text} />
                <Text style={styles.myWalletTitle}>My Wallet</Text>
            </View>

            <View style={styles.background}>
                <CoinsIcon color={theme.colors.points} size={30} />
                <Card.Title
                    title={customer?.wallet.points !== null ? customer?.wallet.points.toString() : "Loading..."}
                    subtitle="Available Points"
                    titleStyle={styles.title}
                    subtitleStyle={styles.subTitle}
                />
            </View>
            <Pressable
                style={({ pressed }) => [
                    styles.walletPassButton,
                    pressed && { opacity: 0.7 }
                ]}
                onPress={() => router.push(Routes.WALLET_PASS)}
            >
                <WalletIcon size={15} color={theme.colors.onButtonText} />
                <Text style={styles.walletPassButtonText}>{"View Wallet Pass"}</Text>
            </Pressable>

            <WalletStatistic
                color={theme.colors.totalEarned}
                icon={TrendingUpIcon}
                text="Total Earned"
                count={walletStats.totalEarned}
            />
            <WalletStatistic
                color={theme.colors.totalSpent}
                icon={TrendingDownIcon}
                text="Total Spent"
                count={walletStats.totalSpent}
            />
            <View style={[styles.divider, { backgroundColor: theme.mode == "light" ? "#e3e3e3" : "#424242FF" }]} />
            <WalletStatistic
                color={theme.colors.itemsGiven}
                icon={PackageIcon}
                text="Items Given"
                count={walletStats.itemsGiven}
            />
            <WalletStatistic
                color={theme.colors.itemsTaken}
                icon={PackageIcon}
                text="Items Taken"
                count={walletStats.itemsTaken}
            />
        </Card>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    card: {
        width: "100%",
        padding: 18,
        backgroundColor: theme.colors.cardBackground,
        marginBottom: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.dropdownBorder,
        borderRadius: 15
    },
    background: {
        width: "100%",
        height: 130,
        backgroundColor: theme.colors.background,
        marginVertical: 20,
        borderRadius: 6,
        justifyContent: "center",
        alignItems: "center"
    },
    title: {
        fontSize: 25,
        fontWeight: "bold",
        alignSelf: "center",
        color: theme.colors.text
    },
    subTitle: {
        alignSelf: "center",
        color: theme.colors.text
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    myWalletTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: theme.colors.text
    },
    walletPassButton: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.primary,
        borderRadius: 8,
        paddingHorizontal: 20,
        paddingVertical: 10,
        gap: 10,
        borderWidth: 1,
        borderColor: theme.colors.dropdownBorder,
        marginBottom: 12,
    },
    walletPassButtonText: {
        fontWeight: "500",
        color: theme.colors.onButtonText
    },
    divider: {
        height: .5,
        marginVertical: 4,
    }
})

export default MyWallet;