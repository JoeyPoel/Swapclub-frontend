import * as React from 'react';
import {Pressable, StyleSheet, View} from "react-native";
import {Card, Text} from 'react-native-paper';
import {CoinsIcon, WalletIcon} from "lucide-react-native";
import { useTheme } from '@/src/theme/ThemeContext';
import { useWalletPoints } from "@/src/hooks/useWalletPoints";
import {router} from "expo-router";
import {Routes} from "@/src/routes/routes";

const MyWallet = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { points }  = useWalletPoints();

    return (
    <Card style={styles.card}>
        <View style={styles.row}>
            <WalletIcon size={20} color={theme.colors.text}/>
            <Text style={styles.myWalletTitle}>My Wallet</Text>
        </View>

        <View style={styles.background}>
            <CoinsIcon color={theme.colors.pointsBackground} size={30}/>
            <Card.Title
                title= {points !== null ? points.toString() : "Loading..."}
                subtitle= "Available Points"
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
            <WalletIcon size={15} color={theme.colors.onButtonText}/>
            <Text style={styles.walletPassButtonText}>{"View Wallet Pass"}</Text>
        </Pressable>
    </Card>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    card: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.cardBackground,
        marginBottom: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.dropdownBorder,
        borderRadius: 10
    },

    background: {
        width: "90%",
        height: 130,
        backgroundColor: theme.colors.background,
        alignSelf: "center",
        margin: 10,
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
        margin: 10,
        width: "80%"
    },
    myWalletTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: theme.colors.text
    },
    walletPassButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.colors.primary,
        borderRadius: 8,
        marginTop: 5,
        marginBottom: 15,
        paddingHorizontal: 20,
        paddingVertical: 10,
        gap: 10,
        borderWidth: 1,
        borderColor: theme.colors.dropdownBorder,
    },
    walletPassButtonText: {
        fontWeight: "500",
        color: theme.colors.onButtonText
    },
})

export default MyWallet;