import { useEffect, useState } from 'react';
import { Alert, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BackButton, CustomButton, CustomInput, SectionHeader } from '@/components';
import { useGallery, useJourney } from '@/hooks';
// import { addJourney } from '@/screens/redux/journeySlice';
import { inputText } from '@/utils/textUtils';
import { useNetworkContext } from '@/context/NetworkContext';
// import { useDispatch } from 'react-redux';

const CreateJourney = ({ navigation, route }: any) => {
    // const dispatch = useDispatch();
    const { saveJourney } = useJourney();
    const { photos } = useGallery();

    const {isConnected} = useNetworkContext();

    const [formData, setFormData] = useState({
        title: '',
        destination: '',
        dates: '',
        notes: '',
        photos: [] as string[],
    });

    const currentJourneyId = formData?.title;
    const currentJourneyPhotos = photos.filter((p: any) => p.journeyId === currentJourneyId);

    useEffect(() => {
        if (route.params?.capturedPhoto) {
            setFormData((prev) => ({...prev,photos: [...prev.photos, route.params.capturedPhoto]}));
            navigation.setParams({ capturedPhoto: undefined });
        }

        if (route.params?.draftData) {
            setFormData(route.params.draftData);
        }
    }, [route.params?.draftData]);

    const handleAddPhoto = () => {
        Keyboard.dismiss();

        if (!formData.title.trim() || !formData.destination.trim()) {
            Alert.alert("Required Fields", "Please fill in all journey details before adding photos.");
            return;
        }

        navigation.navigate('CameraScreen', {
            origin: 'CreateJourney',
            journeyTitle: currentJourneyId,
            journeyId: currentJourneyId,
            draftData: formData
        });
    };

    const save = () => {
        Keyboard.dismiss();

        if (!formData.title.trim() || !formData.destination.trim()) {
            Alert.alert("Required Fields", "Please enter a journey title and destination.");
            return;
        }

        if(!isConnected){return;}

        // console.log("Saving journey details: ", formData);
        const newJourney = {
            id: Date.now().toString(),
            ...formData,
            photos: [],
        };

        saveJourney(newJourney);
        // dispatch(addJourney(newJourney));

        Alert.alert("Success", "Journey saved successfully!", [
            { text: "OK", onPress: () => navigation.navigate('SaveJourney', { journeyData: newJourney }) }
        ]);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
                <SectionHeader overline="YOUR SPACE" title='New journey' />

                <ScrollView style={styles.view}
                    // keyboardShouldPersistTaps="handled"         //Buttons work on the very first tap.
                    // keyboardDismissMode="on-drag"               //Keyboard hides automatically as you scroll.
                >
                    <BackButton onPress={() => navigation.goBack()} />

                    <View style={{ marginTop: 10 }}>
                        <Text style={styles.title}>Create a journey</Text>
                        <Text style={styles.subtitle}>Add trip details, then photos from the camera. Location tags are set when you capture.</Text>
                    </View>

                    <CustomInput
                        label="Title"
                        required
                        placeholder="A weekend in the hills"
                        value={formData.title}
                        onChangeText={(value) => setFormData({ ...formData, title: inputText(value) })}
                    />

                    <CustomInput
                        label="Destination"
                        required
                        placeholder="Manali, India"
                        value={formData.destination}
                        onChangeText={(value) => setFormData({ ...formData, destination: inputText(value) })}
                    />

                    <CustomInput
                        label="Dates"
                        placeholder="Oct 18-20"
                        value={formData.dates}
                        onChangeText={(value) => setFormData({ ...formData, dates: inputText(value) })}
                    />

                    <CustomInput
                        label="Notes"
                        placeholder="What are you looking for?"
                        multiline={true}
                        value={formData.notes}
                        onChangeText={(value) => setFormData({ ...formData, notes: inputText(value) })}
                    />

                    <View>
                        <View style={styles.photoContainer}>
                            <Text style={styles.text}>Photos</Text>
                            <Text >{currentJourneyPhotos.length}</Text>
                        </View>

                        {currentJourneyPhotos.length > 0 ? (
                            <View style={styles.grid}>
                                {currentJourneyPhotos.map((photo: any) => (
                                    <Image key={photo.id} source={{ uri: photo.uri }} style={styles.thumbnail}/>
                                ))}
                            </View>
                        ) : (
                            <Text style={styles.innerText}>No photos yet - add some with the camera.</Text>
                        )}
                    </View>
                </ScrollView>

                <View style={styles.button}>
                    <CustomButton
                        title='Add photo'
                        variant='tertiary'
                        flex={1}
                        onPress={handleAddPhoto} />

                    <CustomButton
                        title='Save journey'
                        flex={1}
                        onPress={save}
                    />
                </View>
        </KeyboardAvoidingView>
    )
}

export default CreateJourney

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
    },

    view: {
        padding: 20,
    },

    title: {
        fontSize: 30,
        lineHeight: 36,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 4,
    },

    subtitle: {
        fontSize: 14,
        marginBottom: 20,
        lineHeight: 24,
        fontFamily: 'System',
        fontWeight: 'normal',
    },

    text: {
        fontSize: 20,
        fontWeight: 600,
        // marginTop: 10,
        marginBottom: 16,
    },

    innerText: {
        fontSize: 14,
        // fontWeight:600,
        // marginTop:10,
        marginBottom: 18,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 12,
    },

    thumbnail: {
        width: 72,
        height: 72,
        borderRadius: 16,
        resizeMode: 'cover',
        backgroundColor: '#EAEAEA',
    },

    button: {
        paddingTop: 16,
        paddingHorizontal:20,
        flexDirection: "row",
        gap: 8,
        marginBottom: 10,
    },

    photoContainer:{ 
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: 'center' 
    },
})