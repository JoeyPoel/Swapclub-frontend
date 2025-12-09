import {JSX} from "react/jsx-runtime";
import {StyleSheet, View, Text} from "react-native";
import {useTheme} from "@/src/theme/ThemeContext";
import QRCode from "react-native-qrcode-svg";

export default function WalletPassScreen(): JSX.Element {
    const { theme, mode } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>TheSwapClub</Text>
            <Text style={styles.subtitle}>Member Pass</Text>

            <View style={styles.section}>
                <Text style={styles.name}>Alex Johnson</Text>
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