import { FlatList, StyleSheet, View, Text, TouchableOpacity } from 'react-native'

import { BackButton, Card, SectionHeader } from '@/components'
import { useWishlist } from '@/hooks'
import { WishlistItem } from './components'
// import { useWishlistContext } from '@/context/WishlistContext'

const WishlistScreen = ({ navigation }: any) => {
    const { wishlistItems, toggleWishlist } = useWishlist();
    // const {clearWishlist} = useWishlistContext();
    // const handleClear = () => {clearWishlist()};

    const header = () => {
        return (
            <View style={{ paddingBottom: 20, }}>
                <BackButton
                    onPress={() => {
                        if (navigation.canGoBack()) {
                            navigation.goBack();
                        } else {
                            navigation.navigate('BottomTabNavigator', { screen: 'Profile' });
                        }
                    }}
                />
            </View>

            //  <View style={styles.actionRow}>
            //     <BackButton onPress={() => navigation.goBack()} />
            //     {wishlistItems.length > 0 && (
            //         <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            //             <Text style={styles.clearButtonText}>Clear History</Text>
            //         </TouchableOpacity>
            //     )}
            // </View> 
        )
    }

    const empty = () => {
        return (
            <Card
                title="Nothing saved yet"
                subtitle="Save products you want to come back to."
                buttonText='Explore essentials'
                onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Essentials' })} />
        )
    };

    return (
        <View style={styles.container}>
            <SectionHeader overline="YOUR SPACE" title="Your wishlist" subtitle="Your shortlist for the next adventure." />

            <FlatList
                data={wishlistItems}
                keyExtractor={item => String(item.id)}
                style={styles.card}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (<WishlistItem wishlistItem={item} onRemove={() => toggleWishlist(item)} />)}
                ListHeaderComponent={header}
                ListEmptyComponent={empty}
            />
        </View>
    )
}

export default WishlistScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
    },

    card: {
        padding: 20,
    },
})