import { StyleSheet, Text, View } from 'react-native'
import { CustomButton } from './index'

export const Card = ({ title, subtitle, buttonText, onPress }: any) => {
    return (
        <View style={styles.container}>
            <View style={styles.innerContainer}>
                {title && (<Text style={styles.title}>{title}</Text>)}
                <Text style={styles.subtitle}>{subtitle}</Text>
                {buttonText && (<CustomButton title={buttonText} onPress={onPress} />)}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 18,
        padding: 8,
        backgroundColor: 'white',
    },

    innerContainer: {
        alignItems: "center",
        padding: 20,
    },

    title: {
        fontSize: 20,
        lineHeight: 26,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 14,
    },

    subtitle: {
        fontSize: 14,
        marginBottom: 20,
        textAlign: "center",
        lineHeight: 20,
        fontFamily: 'System',
        fontWeight: 'normal',
    },

    button: {
        width: "100%",
    },
})