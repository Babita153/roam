import { StyleSheet, Text, View } from 'react-native'

export const Details = ({ data }: any) => {
    const detailsData = data || {};

    return (
        <View style = {{gap:10}}>
            <Text style={styles.heading}>Personal details</Text>

            <View style={styles.card}>
                <View>
                    <Text style={styles.headingText}>FULL NAME</Text>
                    <Text style={styles.valueText}>{detailsData.name || "Not Provided"}</Text>
                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={styles.headingText}>EMAIL</Text>
                    <Text style={styles.valueText}>{detailsData.email || "Not Provided"}</Text>
                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={styles.headingText}>PHONE</Text>
                    <Text style={styles.valueText}>{detailsData.phone || "Not Provided"}</Text>
                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={styles.headingText}>HOME LOCATION</Text>
                    <Text style={styles.valueText}>{detailsData.city || "Not Provided"}</Text>
                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={styles.headingText}>ABOUT ME</Text>
                    <Text style={styles.valueText}>{detailsData.bio || "Not Provided"}</Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({

    heading: {
        fontSize: 18,
        lineHeight: 24,
        fontFamily: 'System',
        fontWeight: 'bold',
    },

    card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 20,
    },

    headingText: {
        fontSize: 12,
        lineHeight: 18,
        fontFamily: 'System',
        color: "#050505c2",
        letterSpacing: 0.4,
    },

    valueText: {
        fontSize: 16,
        lineHeight: 22,
        fontFamily: 'System',
    }
})