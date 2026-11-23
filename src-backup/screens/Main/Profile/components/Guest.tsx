import { useNavigation } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '@/components';
import { useUserContext } from '@/context/UserContext';

// import { useAppDispatch } from '@/hooks';
// import { clearUserSession } from '@/screens/redux/userSlice';

export const Guest = () => {
    const {clearUserSession} = useUserContext();
    // const dispatch = useAppDispatch();
    const navigation = useNavigation<any>();

    const handleRedirectToAuth = (mode: 'SignIn' | 'SignUp') => {
        clearUserSession();
        // dispatch(clearUserSession());
        navigation.navigate('AuthNavigator', { screen: 'AuthScreen', params: { screenMode: mode }});
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.text}>You're browsing as a guest</Text>
                <Text>Browse the shop and try the camera freely. Sign in to save photos, wishlists, carts and journeys.</Text>
            </View>

            <View style={{ marginTop: 20 }}>
                <CustomButton title='Create your account' onPress={() => handleRedirectToAuth('SignUp')} />
                <CustomButton title='Sign in' variant="tertiary" onPress={() => handleRedirectToAuth('SignIn')} />
            </View>

            <View>
                <Text style={styles.text}>What you can do now</Text>
                <View style={styles.card}>
                    <Text style={styles.innertext}>Browse Home and Travel essentials</Text>
                    <Text style={styles.innertext}>Open product details</Text>
                    <Text style={styles.innertext}>Open gallery and try the camera</Text>
                </View>
            </View>

            <View style={{ marginTop: 20 }}>
                <Text style={styles.text}>Needs an account</Text>
                <View style={styles.card}>
                    <Text style={styles.innertext}>Wishlist & cart</Text>
                    <Text style={styles.innertext}>Checkout</Text>
                    <Text style={styles.innertext}>Saving photos to your gallery</Text>
                    <Text style={styles.innertext}>Creating and editing journeys</Text>
                    <Text style={styles.innertext}>Personal profile & preferences</Text>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    card: {
        backgroundColor: "#ffff",
        padding: 20,
        borderRadius: 26,
    },

    text: {
        fontSize: 20,
        lineHeight: 26,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 10,
    },

    innertext: {
        fontSize: 16,
        marginBottom: 10,
        letterSpacing: 0.3,
        lineHeight: 22,
        fontFamily: 'System',
        fontWeight: 'normal',
    },
})