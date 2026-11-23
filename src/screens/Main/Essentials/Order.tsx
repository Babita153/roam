import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';

import { SectionHeader, BackButton, Card } from '@/components'
import { useOrderContext } from '@/context/OrderContext';
// import { useAppSelector, useAppDispatch } from '@/hooks'
// import { clearOrder } from '@/redux/orderSlice'

const Order = ({ navigation }: any) => {
    const { order: pastOrder } = useOrderContext();
    // const pastOrder = useAppSelector((state) => state.order.placedOrder);

    // const dispatch = useAppDispatch();
    // const handleClear = () => {
    //     dispatch(clearOrder());
    // };

    // const handleClear = () => { clearOrder()};

    const order = ({ item }: { item: any }) => {
        return (
            <TouchableOpacity style={styles.orderCard} activeOpacity={0.4} onPress={() => navigation.navigate('OrderDetails', { order: item })}>
                <View style={styles.cardHeader}>
                    <Text style={styles.orderId}>{item.id}</Text>
                    <Text style={styles.orderDate}>{item.date}</Text>
                </View>

                <View style={styles.cardFooter}>
                    <View style={{ flexDirection: "row" }}>
                        <Ionicons name="location-outline" size={12} color="#c50c0c" style={{ marginTop: 1 }} />
                        <Text style={styles.addressLabel} numberOfLines={1}>{item.address}</Text>
                    </View>
                    <Text style={styles.orderTotal}>Total: ₹{item.total.toFixed(2)}</Text>
                </View>
            </TouchableOpacity>
        )
    };

    const empty = () => {
        return (
            <Card
                title="No orders yet."
                subtitle="You haven't ordered any products yet."
                buttonText='Browse essentials'
                onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Essentials' })}
            />
        )
    }

    return (
        <View style={styles.container}>
            <SectionHeader overline="YOUR SPACE" title="Your Orders" subtitle="Your gear, ready for the next trip." />
            <View style={{ padding: 14, }}>
                <BackButton onPress={() => navigation.reset({
                    index: 0,
                    routes: [{
                        name: 'BottomTabNavigator',
                        params: { screen: 'Profile' },
                    }],
                })} />

                {/* <BackButton onPress={() => navigation.goBack()} /> */}

                {/* <View style={styles.actionRow}>
                    <BackButton onPress={() => navigation.goBack()} />

                    {pastOrder.length > 0 && (
                        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
                            <Text style={styles.clearButtonText}>Clear History</Text>
                        </TouchableOpacity>
                    )}
                </View> */}

                <FlatList
                    data={pastOrder}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingTop: 14 }}
                    showsVerticalScrollIndicator={false}
                    renderItem={order}
                    ListEmptyComponent={empty}
                />
            </View>
        </View>
    )
}

export default Order

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#888',
        fontSize: 14,
    },
    orderCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
        borderColor: '#e0e0e0',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderColor: '#f0f0f0',
        paddingBottom: 6,
    },
    orderId: {
        fontWeight: 'bold',
        color: '#333',
    },
    orderDate: {
        color: '#666',
        fontSize: 13,
    },
    itemLine: {
        fontSize: 14,
        color: '#444',
        marginVertical: 2,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        paddingTop: 8,
        borderColor: '#f0f0f0',
    },
    addressLabel: {
        fontSize: 12,
        color: '#777',
        width: '60%',
    },
    orderTotal: {
        fontWeight: 'bold',
        color: '#2e7d32',
        fontSize: 15,
    },



    // actionRow: {
    //     flexDirection: 'row',
    //     justifyContent: 'space-between',
    //     alignItems: 'center',
    // },
    // clearButton: {
    //     paddingVertical: 6,
    //     paddingHorizontal: 12,
    //     borderRadius: 6,
    //     backgroundColor: '#fdecea',
    // },
    // clearButtonText: {
    //     color: '#c62828',
    //     fontSize: 13,
    //     fontWeight: '600',
    // },
})
