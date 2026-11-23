import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '@/types/product';

type Props = {
    wishlistItem: Product;
    onRemove: () => void;
};

export const WishlistItem = ({ wishlistItem }: Props) => {
    const navigation = useNavigation<any>();

    return (
        <View style={styles.card}>
            <Pressable style={styles.row} onPress={() => navigation.navigate('ProductDetails', { product: wishlistItem })}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: wishlistItem.thumbnail }} style={styles.image} />
                    <View style={styles.textContainer}>
                        <Text style={styles.text} numberOfLines={2}>{wishlistItem.title}</Text>
                        <Text style={styles.subtext}>₹{wishlistItem.price.toFixed(2)}</Text>
                    </View>
                </View>

                <View>
                    <Ionicons name="chevron-forward" size={20} color="#888" />
                </View>
            </Pressable >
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
        justifyContent: "space-between",
    },

    imageContainer: { 
        flexDirection: "row", 
        gap: 6, 
        width: "68%" 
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
})
