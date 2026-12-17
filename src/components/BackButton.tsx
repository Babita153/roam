import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';

export const BackButton = ({ onPress, color = "black", showText= true }: any) => {
    return (
        <Pressable style={styles.container} onPress={onPress}>
            <Ionicons name="arrow-back" size={18} color={color} />
            {showText && (
                <Text style={[styles.text, { color }]}>
                    Back
                </Text>
            )}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },

    text: {
        fontSize: 18,
        lineHeight: 24,
        fontFamily: 'System',
        fontWeight: 'normal',
    }
})