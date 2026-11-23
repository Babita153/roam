import { StyleSheet, Text, View } from 'react-native'

export const Header = () => {
    return (
        <View style={styles.header}>
            <Text style={styles.logo}>roam<Text style={styles.dot}>.</Text></Text>
            <Text style={styles.logoText}>YOUR EVERYDAY TRAVEL COMPANION</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: "#263A35",
        padding: 20,
        borderRadius: 8,
    },

    logo: {
        fontSize: 24,
        color: "white",
        fontWeight: 'bold',
        marginTop: 50,
    },

    dot: {
        color: '#b1e7c9',
    },

    logoText: {
        color: '#A6B4AC',
        fontSize: 12,
        letterSpacing: 0.5,
        marginTop: 8,
    },
})