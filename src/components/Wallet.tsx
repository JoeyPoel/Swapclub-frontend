import * as React from 'react';
import {StyleSheet, View} from "react-native";
import {Button, Card, Text, Icon } from 'react-native-paper';
import {CoinsIcon, WalletIcon} from "lucide-react-native";

const MyComponent = () => (
    <Card style={styles.card}>
        <View style={styles.row}>
            <WalletIcon size={20}/>
            <Text style={styles.myWalletTitle}>My Wallet</Text>
        </View>

        <View style={styles.background}>
            <CoinsIcon color="#fe9a00" size={30}/>
            <Card.Title
                title= "200"
                subtitle= "Available Points"
                titleStyle={styles.title}
                subtitleStyle={styles.subTitle}

            />

        </View>


    </Card>
);

const styles = StyleSheet.create({
    card: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#fff',
        marginBottom: 10,

    },

    background: {
        width: "90%",
        height: 130,
        backgroundColor: '#d8e3e9',
        alignSelf: "center",
        margin: 10,
        borderRadius: 6,
        justifyContent: "center",
        alignItems: "center"
    },
    title: {
        fontSize: 25,
        fontWeight: "bold",
        alignSelf: "center"
    },
    subTitle: {
        alignSelf: "center"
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

    }
})

export default MyComponent;