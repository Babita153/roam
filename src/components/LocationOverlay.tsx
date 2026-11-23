import { Image, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

type LocationData = {
    latitude: number;
    longitude: number;
    address: string;
};

type Props = {
    location: LocationData;
};

export const LocationOverlay = ({ location }: Props) => { 
    const date = new Date().toLocaleDateString('en-IN');
    const time = new Date().toLocaleTimeString('en-IN');

    // const dateTime = new Date().toLocaleString('en-IN');

    // const time = new Date().toLocaleTimeString('en-IN', {
    //     hour: '2-digit',
    //     minute: '2-digit',
    // });

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map} scrollEnabled={false} zoomEnabled={false} //stops moving zoom
                liteMode   //fast load times, prevent scroll lag
                initialRegion={{
                    latitude: location.latitude,   //coordinates
                    longitude: location.longitude,
                    latitudeDelta: 0.01,   // defines zoom level 
                    longitudeDelta: 0.01,
                }}>
                <Marker coordinate={{ latitude: location.latitude, longitude: location.longitude }} />
            </MapView>

            <View style={styles.details}>
                <Text style={styles.address}>{location.address}</Text>
                <Text style={styles.text}>{date} | {time}</Text>
                {/* <Text style={styles.text}>Lat: {location.latitude.toFixed(4)}</Text>
                <Text style={styles.text}>Lon: {location.longitude.toFixed(4)}</Text> */}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        width: 260,
        backgroundColor: '#222',
        borderRadius: 10,
        overflow: 'hidden',
    },

    map: {
        width: 66,
        height: 72,
    },

    details: {
        flex: 1,
        padding: 8,
        justifyContent: 'center',
    },

    locationheader: {
        flexDirection: "row",
        gap: 10,
    },

    icon: {
        height: 10,
        width: 10,
    },

    title: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 5,
    },

    address: {
        color: 'white',
        fontSize: 10,
        marginBottom: 5,
    },

    text: {
        color: '#ddd',
        fontSize: 9,
        marginBottom: 3,
    },
});
