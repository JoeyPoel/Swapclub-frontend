import * as React from 'react';
import {StyleSheet, View} from "react-native";
import {Button, Card, Text, Icon } from 'react-native-paper';
import {CoinsIcon} from "lucide-react-native";

const MyComponent = () => (
    <Card>
        <Card.Title title="My Wallet" />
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
    background: {
        width: "80%",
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
        alignSelf: "center"
    },
    subTitle: {
        alignSelf: "center"
    }
})

export default MyComponent;