import { StyleSheet, Text, View } from "react-native";

export default function Navbar() {
    return (
        <View style={styles.navContainer}>
            <Text>Navbar Aqui</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    navContainer: {
        backgroundColor: "blue",
        padding: 10,
    },
});