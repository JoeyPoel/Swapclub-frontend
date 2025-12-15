import * as React from 'react';
import {Button, StyleSheet, View} from "react-native";
import {Card, Text} from 'react-native-paper';
import {CoinsIcon, WalletIcon} from "lucide-react-native";
import { useTheme } from '@/src/theme/ThemeContext';
import { useWalletPoints } from "@/src/hooks/useWalletPoints";
//import {useAuthForProvider} from "@/src/hooks/useAuthForProvider";
import {router} from "expo-router";
import {Routes} from "@/src/routes/routes";

const MyWallet = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    // Disabled for causing ESLint error, was not being used.
    //const { token } = useAuthForProvider();
    const  points  = useWalletPoints();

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
        <Button
            title={"View Wallet Pass"}
            onPress={() => router.push(Routes.WALLET_PASS)}
        />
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
    }
})

export default MyWallet;