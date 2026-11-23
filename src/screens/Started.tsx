import { Image, ScrollView, StyleSheet, Text, View,} from 'react-native'
import { useNavigation } from '@react-navigation/native';

import { CustomButton, Header } from '@/components'
// import { useNotifications } from '@/hooks';
// import { useEffect, useState } from 'react';

const Started = () => {
    const navigation = useNavigation<any>();

    // const [fcmToken, setFcmToken] = useState<string | null>(null);
    // const { getFirebaseToken } = useNotifications();

    // useEffect(() => {
    //     getFirebaseToken().then((token) => {
    //         if(token) {
    //             setFcmToken(token);
    //             console.log('Your google fcm token');
    //             console.log(token);
    //         }
    //     });
    // }, []);
    
    return (
        <View style={styles.container}>
            <Header />
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80' }}
                style={styles.image}
            />
            <ScrollView style={styles.innerContainer}>
                <View>
                    <Text style={styles.text}>LESS SCROLLING. MORE EXPLORING.</Text>
                    <Text style={styles.heading}>Your next story starts somewhere.</Text>
                    <Text style={styles.subheading}>Plan little adventures, capture the places you find, and keep your favourite travel memories in one place..</Text>
                </View>

                {/* <View style={styles.tokenContainer}>
                    <Text style={styles.tokenTitle}>Firebase Connection Status:</Text>
                    {fcmToken ? (
                        <Text style={styles.tokenBadge} selectable={true}>{fcmToken}</Text>
                    ) : (
                        <View style={styles.tokenLoading}>
                            <ActivityIndicator size = "small" color="#007AFF"/>
                            <Text style={styles.tokenLoadingText}>Requesting device key..</Text>
                        </View>
                    )}
                </View> */}

                <CustomButton title='Create your account' onPress={() => navigation.navigate('AuthScreen', { screenMode: 'SignUp' })} />
                <CustomButton title='I already have an account' variant="tertiary" onPress={() => navigation.navigate('AuthScreen', { screenMode: 'SignIn' })} />
                <CustomButton
                 title="Continue without an account"
                 variant="secondary"
                 onPress={() => navigation.getParent()?.navigate('AppNavigator')}
                />

                <View style={styles.bottom}>
                    <View style={styles.card}>
                        <Text style={styles.cardText}>Photos</Text>
                        <Text style={styles.cardInnerText}>Keep the moment</Text>
                    </View>
                    <View style={styles.card}>
                        <Text style={styles.cardText}>Explore</Text>
                        <Text style={styles.cardInnerText}>Build journeys</Text>
                    </View>
                    <View style={styles.card}>
                        <Text style={styles.cardText}>Remember</Text>
                        <Text style={styles.cardInnerText}>Save your story</Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

export default Started

const styles = StyleSheet.create({
    container: {
        flex: 2,
        backgroundColor: '#f7f6f2',
        // backgroundColor:"red",
    },

    image: {
        height: 280,
        width: "100%",
    },

    innerContainer: {
        padding: 20,
        backgroundColor: '#f7f6f2',
    },

    text: {
        fontSize: 12,
        letterSpacing: 0.5,
        marginTop: 8,
        marginBottom: 8,
    },

    heading: {
        fontSize: 26,
        lineHeight: 32,
        fontFamily: 'System',
        fontWeight: 'bold',
    },
    subheading: {
        fontSize: 14,
        marginTop: 10,
        marginBottom: 20,
    },

    bottom: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 30,
        marginBottom: 60,
    },

    card: {
        borderRadius: 12,
        backgroundColor: "white",
        height: 60,
        width: 112,
        alignItems: "center",
        padding: 10,
    },

    cardText: {
        fontSize: 14,
        fontWeight: 500,
        marginBottom: 6,
    },

    cardInnerText: {
        fontSize: 10,
    },


    tokenContainer: {
        backgroundColor: '#f8fafc',
        padding: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        marginBottom: 20,
    },
    tokenTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#475569',
        marginBottom: 6,
    },
    tokenBadge: {
        fontSize: 12,
        color: '#16a34a',
        backgroundColor: '#f0fdf4',
        padding: 8,
        borderRadius: 6,
        borderWidth: 0.5,
        borderColor: '#bbf7d0',
    },
    tokenLoading: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    tokenLoadingText: {
        fontSize: 12,
        color: '#64748b',
        marginLeft: 8,
    },
})






