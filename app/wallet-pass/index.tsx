import {JSX} from "react/jsx-runtime";
import {StyleSheet, View, Text, Button} from "react-native";
import {useTheme} from "@/src/theme/ThemeContext";
import QRCode from "react-native-qrcode-svg";
import {router} from "expo-router";

export default function WalletPassScreen(): JSX.Element {
    const { theme, mode } = useTheme();
    const styles = createStyles(theme);
    const name = "Alex Johnson";

    function formatNameCredentials(name: string): string {
        const names: string[] = name.trim().split(/\s+/);

        if (names.length === 0) return "";

        const firstLetter: string = names[0][0] ?? "";
        const lastLetter: string = names.length > 1 ? names[names.length - 1][0] : "";
        return (firstLetter + lastLetter).toUpperCase();
    }

    return (
        <View style={styles.container}>
            <Button
                title={"back"}
                onPress={() => router.back()}
            />
            <Text style={styles.title}>TheSwapClub</Text>
            <Text style={styles.subtitle}>Member Pass</Text>

            <View style={styles.section}>
                <View style={styles.nameCredentials}>
                    <Text style={styles.credText}>{formatNameCredentials(name)}</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.name}>{name}</Text>
            </View>

            <View style={styles.infoRow}>
                <View style={styles.infoColumn}>
                    <Text style={styles.label}>Points Balance</Text>
                    <Text style={styles.value}>285</Text>
                </View>

                <View style={styles.infoColumn}>
                    <Text style={styles.label}>Member Since</Text>
                    <Text style={styles.value}>January</Text>
                </View>
            </View>

            <View style={styles.qrWrapper}>
                <QRCode
                    value="https://github.com/rowen-z"
                    size={220}
                    backgroundColor="transparent"
                    color={theme.colors.text}
                />
            </View>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 40,
        backgroundColor: theme.colors.background,
        alignItems: "center",
        gap: 12,
    },
    title: {
        color: theme.colors.text,
        fontWeight: "700",
        fontSize: 22,
    },
    subtitle: {
        color: theme.colors.lightText,
        fontSize: 16,
    },
    section: {
        marginTop: 10,
        marginBottom: 20,
    },
    name: {
        color: theme.colors.text,
        fontWeight: "600",
        fontSize: 18,
    },
    nameCredentials: {
        backgroundColor: theme.colors.primary,
        aspectRatio: 1,
        height: 68,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    credText: {
        color: theme.colors.text,
        fontWeight: "600",
        fontSize: 18,
    },
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "100%",
        marginBottom: 30,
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
        marginTop: 10,
    }
});