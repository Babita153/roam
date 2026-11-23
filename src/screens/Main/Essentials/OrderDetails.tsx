import { StyleSheet, Text, View, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';

import { BackButton, SectionHeader } from '@/components';

const OrderDetails = ({ route, navigation }: any) => {
    const { order } = route.params;
    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
            <SectionHeader overline="ORDER SUMMARY" title={order.id} subtitle={`Placed on ${order.date}`} />
            <ScrollView contentContainerStyle={styles.content}>
                <BackButton onPress={() => navigation.goBack()} />
                <View style={styles.card}>
                    <Text style={styles.title}>Items Ordered ({order.items.length})</Text>

                    {order.items.map((product: any, index: number) => (
                        <View key={index} style={styles.itemRow}>
                            {product.thumbnail && (<Image source={{ uri: product.thumbnail }} style={styles.productImage} />)}

                            <View style={styles.info}>
                                <Text style={styles.name}>{product.name ?? product.title ?? 'Product'}</Text>
                                <Text style={styles.quantity}>Qty: {product.quantity}</Text>
                            </View>

                            <Text style={styles.price}>₹{(product.price * product.quantity).toFixed(2)}</Text>
                        </View>
                    ))}
                </View>


                <View style={styles.card}>
                    <Text style={styles.title}>Delivery Address</Text>
                    <View style={{ flexDirection: "row", gap: 6 }}>
                        <Ionicons name="location-outline" size={14} color="#c50c0c" style={{ marginTop: 2 }} />
                        <Text style={styles.addressText}>{order.address}</Text>
                    </View>
                </View>


                <View style={styles.card}>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total Paid</Text>
                        <Text style={styles.totalAmount}>₹{order.total.toFixed(2)}</Text>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default OrderDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
    },

    content: {
        padding: 14,
        gap: 12,
    },

    card: {
        backgroundColor: '#ffffff',
        padding: 16,
        borderRadius: 8,
    },

    title: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },

    addressText: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
    },

    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    
    totalLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },

    totalAmount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2e7d32',
    },

    productImage: {
        width: 48,
        height: 48,
        borderRadius: 6,
        marginRight: 12,
        backgroundColor: '#f4f4f4',
        resizeMode: "contain",
    },

    info: {
        flex: 1,
        paddingRight: 8,
    },

    name: {
        fontSize: 14,
        fontWeight: '600',
        color: 'black',
    },

    quantity: {
        fontSize: 12,
        color: '#777',
    },

    price: {
        fontSize: 14,
        fontWeight: '700',
        color: '#333',
    },

    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
})



