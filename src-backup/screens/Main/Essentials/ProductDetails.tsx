import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

import { BackButton, CustomButton, GuestPrompt, SectionHeader } from '@/components';
import { GuestVariant } from '@/components/GuestPrompt';
import { useCart, useWishlist } from '@/hooks';
import { useUserContext } from '@/context/UserContext';
// import { addToCart } from '@/screens/redux/cartSlice';

const ProductDetails = ({ navigation, route }: any) => {
    const product = route.params.product;
    const { wishlistItems, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();
    const { isLoggedIn } = useUserContext();
    // const { wishlistItems, toggleWishlist } = useWishlist();
    const isSaved = wishlistItems.some((item: any) => item.id === product.id);

    // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);
    const [promptVariant, setPromptVariant] = useState<false | GuestVariant>(false);

    const handleWishlistPress = () => {
        if (!isLoggedIn) {
            setPromptVariant('wishlist');
        } else {
            const toastMessage = isSaved ? 'Removed from wishlist' : 'Added to Wishlist';
            toggleWishlist(product);
            Toast.show({
                type: 'customSuccess',
                text1: toastMessage,
                position: 'bottom',
                bottomOffset: 90,
                visibilityTime: 1400,
            });
        }
    };

    return (
        <View style={styles.container}>
            <SectionHeader overline="YOUR SPACE" title="Travel Essentials" />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <BackButton onPress={() => navigation.goBack()} />

                <View style={styles.card}>
                    <View style={styles.imageContainer}>
                        <Image source={{ uri: product.thumbnail }} style={styles.image} />
                    </View>

                    <View style={{ padding: 18, }}>
                        <Text style={styles.category}>{product.category}</Text>
                        <Text style={styles.title}>{product.title}</Text>
                        <Text style={styles.price}>₹{product.price}</Text>
                        <Text style={styles.description}>{product.description}</Text>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.button}>

                <CustomButton
                    title={isSaved ? 'Saved to wishlist' : 'Save to wishlist'}
                    variant='tertiary'
                    flex={1}
                    onPress={handleWishlistPress} />

                <CustomButton
                    title='Add to Cart'
                    flex={1}
                    onPress={() => {
                        if (!isLoggedIn) {
                            setPromptVariant('productCard');
                        } else {
                            addToCart(product);
                            navigation.navigate('AddCart');
                        }
                    }}
                />
            </View>

            <GuestPrompt
                visible={promptVariant !== false}
                variant={promptVariant || 'productCard'}
                onClose={() => setPromptVariant(false)}
            />
        </View>
    )
}

export default ProductDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
    },
    scrollContent: {
        paddingBottom: 20,
        padding: 20,
    },
    errorText: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
        color: '#666',
    },

    card: {
        width: "100%",
        borderRadius: 30,
        backgroundColor: "white",
        overflow: "hidden",
        marginBottom: 10,
        marginTop: 22,
    },

    imageContainer: {
        padding: 12,
        backgroundColor: "#eaece6"
    },
    image: {
        height: 180,
        width: "100%",
        resizeMode: "contain",
    },
    category: {
        fontSize: 12,
        lineHeight: 18,
        fontFamily: 'System',
        fontWeight: 'normal',
        // backgroundColor:"yellow"
    },

    title: {
        fontSize: 18,
        fontFamily: 'System',
        fontWeight: 'bold',
    },

    price: {
        fontSize: 20,
        lineHeight: 44,
        fontFamily: 'System',
        fontWeight: 'bold',
        // backgroundColor:"pink",
    },

    description: {
        fontSize: 12,
        fontFamily: 'System',
        fontWeight: 'normal',
        lineHeight: 18,
        // height: 52,
    },

    button: {
        padding: 20,
        flexDirection: "row",
        gap: 8,
        marginBottom: 10,
    },

})
