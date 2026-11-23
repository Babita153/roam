import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';

import { CustomButton } from '@/components'
import { useWishlist, useCart } from '@/hooks';
import { useNetworkContext } from '@/context/NetworkContext';

export const ButtonGrid = () => {
    const navigation = useNavigation<any>();

    const { wishlistCount } = useWishlist();
    const { cartCount } = useCart();

    const { isConnected } = useNetworkContext();

    const handleNavigate = (screenName: string) => {
        if (!isConnected) return;
        navigation.navigate(screenName);
    };

    return (
        <View>
            <View style={styles.button}>
                <CustomButton title='My Adventures' variant="primary" flex={1} onPress={() => handleNavigate('Adventures')} />
                <CustomButton title={`My wishlist (${wishlistCount})`} flex={1} variant="primary" onPress={() => handleNavigate('WishlistScreen')} />
            </View>
            <View style={styles.button}>
                <CustomButton title={`My cart (${cartCount})`} variant="primary" flex={1} onPress={() => handleNavigate('AddCart')} />
                <CustomButton title='My orders' variant="primary" flex={1} onPress={() => handleNavigate('Order')} />
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    button: {
        flexDirection: "row",
        gap: 8,
    },
})