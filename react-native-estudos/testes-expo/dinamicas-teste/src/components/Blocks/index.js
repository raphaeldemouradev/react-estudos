import { StyleSheet, Text, View } from "react-native";

export default function Blocks() {
    return(
        <View>
            <Text style={styles.bloco}></Text>
        </View>
    )
}

const styles = StyleSheet.create({
    bloco: {
        backgroundColor: '#a1acc2',
        width: 100,
        height: 200,
    },
});