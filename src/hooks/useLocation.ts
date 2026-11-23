import * as Location from 'expo-location';
import { useCallback, useState } from 'react';
import { Alert, Linking } from 'react-native';

export type LocationData = {
    latitude: number;
    longitude: number;
    address: string;
};

export const useLocation = () => {
    const [location, setLocation] = useState<LocationData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const fetchGPSCoordinates = async () => {
        const result = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced, });
        const latitude = result.coords.latitude;
        const longitude = result.coords.longitude;

        const addresses = await Location.reverseGeocodeAsync({ latitude, longitude });
        const place = addresses[0];

        const address = place
            ? [place.name, place.street, place.city, place.region, place.country]
                .filter(Boolean)
                .filter((value, index, array) => array.indexOf(value) === index)
                .join(', ')
            : 'Address unavailable';

        const data: LocationData = { latitude, longitude, address };
        setLocation(data);
        return data;
    };


    const getCurrentLocation = useCallback(async () => {
        try {
            const permission = await Location.getForegroundPermissionsAsync();

            if (permission.status !== 'granted') {
                if (!permission.canAskAgain) {
                    setLocation(null);
                    Alert.alert('Location Access Required', 'Please enable location access in Settings.',
                        [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Go to Settings', onPress: () => Linking.openSettings() },
                        ]
                    );
                    return null;
                }

                const result = await Location.requestForegroundPermissionsAsync();

                if (result.status !== 'granted') {
                    setLocation(null);
                    return null;
                }
            }

            return await fetchGPSCoordinates();
        } catch (error) {
            console.log('Location error:', error);
            return null;
        }
    }, []);

    const handleLocation = async () => {
        setIsLoading(true);
        setLocation(null);
        await getCurrentLocation();
        setIsLoading(false);
    };

    return { location, getCurrentLocation, handleLocation, isLoading };
};
