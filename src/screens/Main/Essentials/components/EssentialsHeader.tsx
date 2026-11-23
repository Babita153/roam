import { useNavigation } from '@react-navigation/native';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { EssentialsHeaderProps } from '@/types/product';
// import { useAppSelector } from '@/hooks';
import { GuestVariant } from '@/components/GuestPrompt';
import { useUserContext } from '@/context/UserContext';

type Props = EssentialsHeaderProps & {
    onPrompt: (variant: GuestVariant) => void;     //State-Free Props
}

export const EssentialsHeader = ({ categories, selectedCategory, onSelectCategory, totalItems, cartItems, wishlistItems, onPrompt }: Props) => {
    const navigation = useNavigation<any>();
    const {isLoggedIn} = useUserContext();
    
    // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);

    const handlePress = (screenName: string, variant: GuestVariant) => {
        if (!isLoggedIn) {
            onPrompt(variant);
        } else {
            navigation.navigate(screenName);
        }
    };

    const selectItem = ({ item }: { item: string }) => {
        const isSelected = item === selectedCategory;
        return (
            <Pressable style={[styles.tagButton, isSelected && styles.tagButtonActive]} onPress={() => onSelectCategory(item)}>
                <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>
                    {item === 'all' ? 'All' : item.charAt(0).toUpperCase() + item.slice(1)}
                    {/* {item.charAt(0).toUpperCase() + item.slice(1)} */}
                </Text>
            </Pressable>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                horizontal
                data={[...new Set(categories)]}
                keyExtractor={(item) => item}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.tagContainer}
                renderItem={selectItem}
            />

            <View style={styles.inner}>
                <Text style={styles.countText}>{totalItems} items</Text>
                <View style={styles.inner}>
                    <Pressable style={styles.tagButton} onPress={() => handlePress('WishlistScreen', 'wishlist')}>
                        <Text style={styles.tagText}>Wishlist({isLoggedIn ? wishlistItems : 0})</Text>
                    </Pressable>

                    <Pressable style={styles.tagButton} onPress={() => handlePress('AddCart', 'cart')}>
                        <Text style={styles.tagText}>Cart({isLoggedIn ? cartItems : 0})</Text>
                    </Pressable>
                </View>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
    },

    tagContainer: {
        flexDirection: "row",
        marginVertical: 16,
        gap: 8,
    },

    tagButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#EAEAEA'
    },

    tagButtonActive: {
        backgroundColor: '#1E2E2A',
        borderColor: '#1E2E2A',
    },

    tagText: {
        fontSize: 14,
        color: '#000000',
        fontWeight: 'bold',
    },

    tagTextActive: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },

    inner: {
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    countText: {
        fontSize: 14,
        color: '#7F7F7F'
    },
})
