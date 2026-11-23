import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import { useJourney } from '@/hooks'
import { useUserContext } from '@/context/UserContext'

export const CountCard = () => {
    const { journey } = useJourney();

    const { isLoggedIn } = useUserContext();
    // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn); 
    const count = isLoggedIn ? journey.length : "No"; 

    return (
        <View style={styles.card1}>
            <Text style={styles.innertext}>YOUR TRAVEL JOURNAL</Text>
            <Text style={styles.text}>
                {count}
                <Text style={styles.innertext}> {count === 1 ? 'journey' : 'journeys'} so far</Text>
            </Text>

            <Text style={styles.innertext}>Each journey can hold a destination, notes and captured moments.</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    card1: {
        backgroundColor: "#e0e7d9",
        padding: 20,
        borderRadius: 26,
    },

    text: {
        fontSize: 28,
        // fontWeight:500,
        lineHeight: 36,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 10,
    },

    innertext: {
        fontSize: 16,
        marginBottom: 10,
        letterSpacing: 0.3,
        lineHeight: 24,
        fontFamily: 'System',
        fontWeight: 'normal',
    },

    item: { backgroundColor: '#fff', padding: 18, borderRadius: 18, marginBottom: 12 },
    itemTitle: { fontSize: 18, fontWeight: '700', marginBottom: 6 },
})