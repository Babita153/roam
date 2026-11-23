import { CameraView, useCameraPermissions } from 'expo-camera';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';

import { GalleryPhoto } from '@/context/GalleryContext';
import { useGallery } from './index';

export type LocationData = {
    latitude: number;
    longitude: number;
    address: string;
    city?: string;
    country?: string;
    region?: string;
};

export type galleryImage = {
    id: string;
    uri: string;
    location?: LocationData;
    ratio?: CameraRatio;
};

export type FlipMode = 'back' | 'front';
export type CameraRatio = '4:3' | '16:9' | '1:1';

export const useCamera = ({ navigation, route }: any) => {
    const cameraRef = useRef<CameraView>(null);
    const [facing, setFacing] = useState<FlipMode>('back');
    const [processing, setProcessing] = useState(false);
    const [permission, requestPermission] = useCameraPermissions();
    const [latestImage, setLatestImage] = useState<string | null>(null);

    const { savePhoto } = useGallery();

    const originScreen = route?.params?.origin;

    useEffect(() => {
        if (!permission?.granted) {
            requestPermission();
        }
    }, [permission]);

    const handleOpenGallery = useCallback(() => {
        navigation.reset({
            index: 0,
            routes: [{
                name: 'BottomTabNavigator',
                params: {screen: 'Gallery'},
            }]
        })
        // navigation.navigate('BottomTabNavigator', {
        //     screen: 'Gallery',
        //     params: { screenMode: 'Gallery' },
        // });
    }, [navigation]);

    const handleFlip = useCallback(() => {
        setFacing((current) => (current === 'back' ? 'front' : 'back'));
    }, []);

    const handleCapture = useCallback(async () => {
        if (!cameraRef.current || processing) return;
        try {
            setProcessing(true);
            const photo = await cameraRef.current.takePictureAsync({ quality: 0.85 });
            if (photo?.uri) {
                const currentJourneyTitle = route?.params?.journeyTitle;
                const newPhoto: GalleryPhoto = {
                    id: Date.now().toString(),
                    uri: photo.uri,
                    title: currentJourneyTitle,
                    journeyId: route?.params?.journeyId || null,
                };
                savePhoto(newPhoto);

                if (originScreen) {
                    navigation.navigate(originScreen, {
                        capturedPhoto: photo.uri,
                        draftData: route?.params?.draftData,
                        journeyData: route?.params?.journeyData,
                        //draftData: route.params.draftData
                    });
                } else {
                    Alert.alert('Success', 'Photo saved to your gallery!');
                }
            }
        } catch (error) {
            Alert.alert('Capture Error', 'Could not take a photo');
            console.error(error);
        } finally {
            setProcessing(false);
        }
    }, [processing, savePhoto, originScreen, navigation, route?.params]);

    return {
        facing,
        cameraRef,
        hasPermission: permission?.granted,
        processing,
        handleOpenGallery,
        handleFlip,
        handleCapture,
        latestImage,
    };
};
