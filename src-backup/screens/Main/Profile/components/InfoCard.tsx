import { StyleSheet, Text, View, Image } from 'react-native';

export const InfoCard = ({ name, email, country, profileImage }: any) => {
    const initial = name ? name.trim().charAt(0).toUpperCase() : '?';
    return (
        <View style={styles.card}>
            {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.image} />
            ) : (
                <View style={styles.imageContainer}>
                    <Text style={styles.initialText}>{initial}</Text>
                </View>
            )}

            <View style={styles.textContainer}>
                <Text style={styles.name}>{name}</Text>
                <Text>{email}</Text>
                <Text>{country}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 20,
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: 10,
        gap: 20,
    },

    image: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },

    imageContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor:"#e0e7d9",
        justifyContent: 'center',
        alignItems: 'center',
    },

    initialText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#555555',
    },

    textContainer:{
        flex:1,
    },

    name: {
        fontSize: 22,
        fontWeight: 600,
        marginBottom: 4,
        color: 'black',
    },
})