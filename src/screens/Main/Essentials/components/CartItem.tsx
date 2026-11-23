// import { useState } from 'react';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';

import { Product } from '@/types/product';

type CartItemProps = {
    cartItem: Product & { quantity?: number };
    onIncrease: () => void;
    onDecrease: () => void;
};

export const CartItem = ({ cartItem , onIncrease, onDecrease}: CartItemProps) => {
    // console.log(cartItem);
    return (
        <View style={styles.card}>
            <View style={styles.row}>
                <View style={styles.imageCard}>
                    <Image source={{ uri: cartItem.thumbnail }} style={styles.image} />
                    <View style={styles.textContainer}>
                        <Text style={styles.text} numberOfLines={2}>{cartItem.title}</Text>
                        <Text style={styles.subtext}>₹{cartItem.price.toFixed(2)} each</Text>
                    </View>
                </View>
                <Text style={styles.text}>₹{(cartItem.price*(cartItem.quantity || 1)).toFixed(2)}</Text>
            </View>

            <View style={styles.quantityRow}>
                <Text style={styles.quantityLabel}>Quantity</Text>
                <View style={styles.quantityContainer}>
                    <Pressable style={styles.quantityButton}  onPress={onDecrease}>
                        <Text style={styles.icon}>-</Text>
                    </Pressable>
                    <Text style={styles.quantityText}>{cartItem.quantity || 1}</Text>
                    <Pressable style={styles.quantityButton} onPress={onIncrease}>
                        <Text style={styles.icon}>+</Text>
                    </Pressable>
                </View>
            </View>
        </View>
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
        justifyContent:"space-between",
    },

    imageCard:{
        flexDirection:"row", 
        gap:6, 
        width:"68%"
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
        fontSize: 16,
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
    quantityRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
        // backgroundColor:"yellow",
        // borderTopColor: '#f5f5f5',
    },
    quantityLabel: {
        fontSize: 14,
        color: '#777',
    },

    quantityContainer:{
        flexDirection:"row",
        // backgroundColor:"red",
        alignItems:"center",
    }, 

    quantityButton: {
        backgroundColor: '#e0e7d9',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 8,
        width:32,
        height:28,
    },
    quantityText: {
        fontWeight: 'bold',
        color: '#333',
        alignItems:"center",
        fontSize:14,
        lineHeight:18,
        minWidth:40,
        textAlign:"center",
        // paddingHorizontal:10,
        // padding:10,
        // backgroundColor:"yellow",
    },

    icon:{
        fontWeight: 'bold',
        color: '#333',
    },
})
