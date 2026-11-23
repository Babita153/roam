import { useNavigation, useRoute } from '@react-navigation/native';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '@/components';
import { useCart } from '@/hooks';
import { useOrderContext } from '@/context/OrderContext';
// import { addOrder } from '@/screens/redux/orderSlice';

type Props = {
    cartTotal: number;
    selectedAddress?: string;
};

export const CartFooter = ({ cartTotal, selectedAddress }: Props) => {
    const navigation = useNavigation<any>();
    // const dispatch = useAppDispatch();

    const { addOrder } = useOrderContext();
    const { clearCart, cartItems } = useCart();

    const route = useRoute();
    const isCheckout = route.name === 'Checkout';

    const handlePlaceOrder = () => {
        if(!cartItems || cartItems.length === 0) return;

        if (!selectedAddress || !selectedAddress.trim()) {
            Alert.alert('Address Required', 'Please enter or select a delivery address before placing your order.');
            return;
        }

        const completeOrder = {
            id: "Order Id- " + Math.floor(Math.random() * 100000),
            date: new Date().toLocaleDateString(),
            items: cartItems,
            total: cartTotal,
            address: selectedAddress || "Standard Delivery"
        };

        addOrder(completeOrder);
        // dispatch(addOrder(completeOrder));

        Alert.alert("Success", "Order Placed Successfully!",
            [{
                text: "OK",
                onPress: () => { 
                    clearCart();
                    // dispatch(clearCart());
                    // navigation.navigate('Order');
                    navigation.replace('Order');
                }
            }]
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.row}>
                    <Text style={styles.title}>Subtotal</Text>
                    <Text style={styles.title}>₹{cartTotal.toFixed(2)}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.subtitle}>Delivery</Text>
                    <Text style={styles.subtitle}>Free</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.title}>Total</Text>
                    <Text style={styles.title}>₹ {cartTotal.toFixed(2)}</Text>
                </View>
            </View>
            {isCheckout ? (
                <CustomButton title='Place Order' onPress={handlePlaceOrder} />
            ) : (
                <CustomButton title='Continue to checkout' onPress={() => navigation.navigate("Checkout")} />
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 30,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 14,
        marginTop: 16,
        marginBottom: 14,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between"
    },

    title: {
        fontSize: 20,
        lineHeight: 28,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 14,
    },

    subtitle: {
        fontSize: 14,
        marginBottom: 20,
        textAlign: "center",
        lineHeight: 24,
        fontFamily: 'System',
        fontWeight: 'normal',
    },
})
