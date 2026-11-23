import { FlatList, StyleSheet, View } from 'react-native'

import { BackButton, Card, SectionHeader } from '@/components'
import { useCart } from '@/hooks'
import { CartFooter, CartItem } from './components'

const AddCart = ({ navigation, }: any) => {
    const { cartItems, cartTotal, increaseQuantity, decreaseQuantity } = useCart();
    const safeCartTotal = Number(cartTotal) || 0;

    const cart = ({ item }: { item: any }) => {
        return (
            <CartItem
                cartItem={item}
                onIncrease={() => increaseQuantity(item.id)}
                onDecrease={() => decreaseQuantity(item.id)} />
        )
    };

    const handleBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('BottomTabNavigator', { screen: 'Essentials' });
        }
    };


    const header = () => {
        return (
            <View style={{ paddingBottom: 20, }}>
                <BackButton onPress={handleBack} />
            </View>
        )
    }

    const emptyCart = () => {
        return (
            <Card
                title="Your cart is empty"
                subtitle="Browse essentials to add gear."
                buttonText="Browse essentials"
                onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Essentials' })}
            />
        );
    };


    return (
        <View style={styles.container}>
            <SectionHeader overline="YOUR SPACE" title="Your Cart" subtitle="Your gear, ready for the next trip." />

            <FlatList
                data={cartItems}
                keyExtractor={item => String(item.id)}
                style={styles.card}
                showsVerticalScrollIndicator={false}
                renderItem={cart}
                ListHeaderComponent={header}
                ListFooterComponent={cartItems.length > 0 ? <CartFooter cartTotal={safeCartTotal} /> : undefined}
                ListEmptyComponent={emptyCart}
            />
        </View>
    )
}

export default AddCart

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
    },

    card: {
        padding: 20,
    }
})