import { StyleSheet, Text, View, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native';

import { CustomButton } from '@/components'

export const ImageHeader = () => {
    const navigation = useNavigation<any>();
    return (
        <View style={styles.card}>
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80' }}
                style={styles.image}
            />
            <View style={styles.inner}>
                <Text style={styles.title}>Your next adventure awaits</Text>
                <Text style={styles.subtitle}>Turn a destination into a story.</Text>
                <CustomButton title='+ Create a journey' variant="secondary" onPress={() => navigation.navigate('CreateJourney')} />
            </View>
        </View>

    )
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 30,
        backgroundColor: "#e0e7d9",
        overflow: "hidden",
    },

    image: {
        height: 200,
        width: "100%",
    },

    inner: {
        padding: 20,
    },

    title: {
        fontSize: 22,
        lineHeight: 28,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 4,
    },

    subtitle: {
        fontSize: 14,
        marginBottom: 20,
        lineHeight: 20,
        fontFamily: 'System',
        fontWeight: 'normal',
    },
})