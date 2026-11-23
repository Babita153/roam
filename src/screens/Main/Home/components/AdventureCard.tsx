import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {Journey} from '@/context/JourneyContext';
// import { Journey } from '@/screens/redux/journeySlice';

type AdventureProps = {
    journey: Journey;
};

export const AdventureCard = ({ journey }: AdventureProps) => {
    const navigation = useNavigation<any>();

    return (
        <Pressable style={styles.card} onPress={() => navigation.navigate('SaveJourney', { journeyData: journey})}>
            <View style={styles.row}>
                <View style={styles.imageContainer}>
                    {/* <Image source={{ uri: journey.image }} style={styles.image} /> */}
                    <View style={styles.textContainer}>
                        <Text style={styles.text} numberOfLines={2}>{journey.title}</Text>
                        <Text style={styles.subtext}>{journey.destination}</Text>
                        <Text style={styles.subtext}>{journey.dates}</Text>
                    </View>
                </View>

                <View>
                    <Ionicons name="chevron-forward" size={20} color="#888" />
                </View>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#FFFFFF",
        // backgroundColor: "yellow",
        borderRadius: 20,
        padding: 14,
        marginVertical: 6,
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "space-between",
    },

    imageContainer: { 
        flexDirection: "row", 
        gap: 6, 
        width: "68%" 
    },

    image: {
        width: 62,
        height: 62,
        resizeMode: 'contain',
        // backgroundColor: "purple"
    },
    textContainer: {
        flex: 1,
        marginLeft: 12,
    },
    text: {
        fontSize: 18,
        fontFamily: 'System',
        fontWeight: 'bold',
        color: '#222',
        // backgroundColor: "red",
    },
    subtext: {
        fontSize: 14,
        fontFamily: 'System',
        color: '#666',
        marginTop: 2,
        // backgroundColor: "green"
    },
})
