import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '@/components';
import { useJourney } from '@/hooks';
import {Journey} from '@/context/JourneyContext';
import { useNetworkContext } from '@/context/NetworkContext';
// import { Journey } from '@/screens/redux/journeySlice';

type JourneyCardProps = {
    item: Journey;
    index: number;
};

export const JourneyCard = ({ item, index }: JourneyCardProps) => {
    const navigation = useNavigation<any>();

    const { removeJourney } = useJourney();

    const {isConnected} = useNetworkContext();

    const handleDelete = () => {
        if (item?.id) {             //you are looking directly at the box on the shelf.
            if(!isConnected) return;
            removeJourney(item.id);
            navigation.navigate('BottomTabNavigator', { screen: 'Adventures' });
        }
    };

    return (
        <Pressable
            style={styles.journeyCard}
            onPress={() => navigation.navigate('SaveJourney', { journeyData: item })}
        >
            <Text style={styles.overline}>JOURNEY {index + 1}</Text>
            {/* <Text style={styles.subtitle}>{photos.length} photos</Text> */}
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.destination}</Text>
            <Text style={styles.subtitle}>{item.dates || 'Dates required'}</Text>
            {/* <Text style={styles.buttonText}>Open Journey</Text> */}
            <View style={styles.button}>
                <CustomButton title='Delete journey' variant="primary" onPress={handleDelete} />
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    journeyCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },

    overline: {
        fontSize: 12,
        color: '#555',
        marginTop: 4,
        fontWeight: 'bold',
        letterSpacing: 0.4,
    },

    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 8,
    },

    subtitle: {
        fontSize: 14,
        color: '#555',
        marginTop: 4
    },

    button: {
        marginTop:20, 
        width:"50%"
    },

    buttonText: {
        color: '#000000f3',
        fontSize: 16,
        fontFamily: 'System',
        fontWeight: 'normal',
        marginTop: 8,
    }

})