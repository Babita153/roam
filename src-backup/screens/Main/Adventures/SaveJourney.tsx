import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, Alert, Image, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

import { BackButton, CustomButton, SectionHeader } from '@/components';
import { useJourney, useGallery } from '@/hooks';
import { useNetworkContext } from '@/context/NetworkContext';

const SaveJourney = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();

    const { removeJourney } = useJourney();
    const { photos } = useGallery();

    const {isConnected} = useNetworkContext();

    const journey = route.params?.journeyData;
    const currentJourneyId = journey?.id ?? journey?.title;

    const currentJourneyPhotos = photos.filter((p: any) =>
        String(p.journeyId) === String(journey?.id) ||
        String(p.journeyId) === String(journey?.title)
    );

    const handleBack = () => {
        // if (navigation.canGoBack()) {
        //     navigation.goBack();
        // } else {
        // navigation.navigate('BottomTabNavigator', { screen: 'Adventures' });
        navigation.reset({
            index: 0,
            routes: [{
                name: 'BottomTabNavigator',
                params: { screen: 'Adventures' },
            }],
        })
        // }
    };

    const handleDelete = () => {
        if (journey?.id) {
            Alert.alert('Delete Journey', 'Are you sure you want to delete this trip?', [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        if(!isConnected) return;
                        removeJourney(journey.id);
                        navigation.navigate('BottomTabNavigator', { screen: 'Adventures' });
                    },
                },
            ]);
        }
    };

    return (
        <View style={styles.container}>
            <SectionHeader overline="YOUR SPACE" title="My Adventures" />
            <ScrollView style={{ padding: 20 }}>
                <BackButton onPress={handleBack} />

                {/* <BackButton onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Adventures' })} /> */}

                <View style={{ marginTop: 20 }}>
                    <Text style={styles.overline}>MY ADVENTURE</Text>
                    <Text style={styles.title}>{journey?.title || 'Untitled Journey'}</Text>
                    <Text style={styles.subtitle}>{journey?.destination || 'No destination set'}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.overline}>YOUR NOTES</Text>
                    <Text style={styles.cardtext}>{journey?.notes || 'No notes added yet.'}</Text>
                </View>

                <View>
                    <View style={styles.photoContainer}>
                        <Text style={styles.text}>Photos</Text>
                        <Text>{currentJourneyPhotos.length}</Text>
                    </View>

                    {currentJourneyPhotos.length > 0 ? (
                        <View style={styles.grid}>
                            {currentJourneyPhotos.map((photo: any) => (
                                <TouchableOpacity
                                    key={photo.id}
                                    activeOpacity={0.8}
                                    onPress={() => navigation.navigate('PhotoPreview', { photoData: photo })}
                                >
                                    <Image source={{ uri: photo.uri }} style={styles.thumbnail} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    ) : (
                        <Text style={styles.innerText}>No photos yet - add some with the camera.</Text>
                    )}
                </View>

                <View style={styles.button}>
                    <CustomButton
                        title="Add photo from camera"
                        variant="primary"
                        onPress={() =>
                            navigation.navigate('CameraScreen', {
                                origin: 'SaveJourney',
                                journeyTitle: journey?.title || currentJourneyId,
                                journeyId: currentJourneyId,
                                journeyData: journey,
                            })
                        }
                    />

                    <CustomButton
                        title="View gallery"
                        variant="tertiary"
                        onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Gallery' })}
                    />
                    <CustomButton title="Delete journey" variant="secondary" onPress={handleDelete} />
                </View>
            </ScrollView>
        </View>
    );
};

export default SaveJourney;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
    },
    overline: {
        fontSize: 14,
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    title: {
        fontSize: 26,
        lineHeight: 36,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        marginBottom: 20,
    },
    card: {
        backgroundColor: "white",
        borderRadius: 26,
        justifyContent: "center",
        padding: 20,
    },
    cardtext: {
        color: "black",
        fontWeight: 'bold',
        fontSize: 18,
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 16,
    },
    innerText: {
        fontSize: 14,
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

    photoContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center'
    },

    button: {
        marginTop: 20,
        marginBottom: 40
    },

});









// import { ScrollView, StyleSheet, Text, View, Alert, Image, TouchableOpacity } from 'react-native';
// import { useRoute, useNavigation } from '@react-navigation/native';

// import { BackButton, CustomButton, SectionHeader } from '@/components';
// import { useJourney, useGallery } from '@/hooks';

// const SaveJourney = () => {
//     const navigation = useNavigation<any>();
//     const route = useRoute<any>();

//     const { removeJourney } = useJourney();
//     const { photos } = useGallery();

//     const journey = route.params?.journeyData;
//     const currentJourneyId = journey?.title;
//     // const currentJourneyId = journey?.id;
//     const currentJourneyPhotos = photos.filter((p: any) => p.journeyId === currentJourneyId);

//     const handleDelete = () => {
//         if (journey?.id) {            //you opened the package that was delivered to the room.
//             Alert.alert("Delete Journey", "Are you sure you want to delete this trip?", [
//                 { text: "Cancel", style: "cancel" },
//                 {
//                     text: "Delete",
//                     style: "destructive",
//                     onPress: () => {
//                         removeJourney(journey.id);
//                         navigation.navigate('BottomTabNavigator', { screen: 'Adventures' });
//                     }
//                 }
//             ]);
//         }
//     };

//     return (
//         <View style={styles.container}>
//             <SectionHeader overline="YOUR SPACE" title="My Adventures" />
//             <ScrollView style={{ padding: 20 }}>
//                 <BackButton onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Adventures' })} />

//                 <View style={{ marginTop: 20 }}>
//                     <Text style={styles.overline}>MY ADVENTURE</Text>
//                     <Text style={styles.title}>{journey?.title || 'Untitled Journey'}</Text>
//                     <Text style={styles.subtitle}>{journey?.destination || 'No destination set'}</Text>
//                 </View>

//                 <View style={styles.card}>
//                     <Text style={styles.overline}>YOUR NOTES</Text>
//                     <Text style={styles.cardtext}>{journey?.notes || 'No notes added yet.'}</Text>
//                 </View>

//                 <View>
//                     <View style={styles.photoContainer}>
//                         <Text style={styles.text}>Photos</Text>
//                         <Text >{currentJourneyPhotos.length}</Text>
//                     </View>

//                     {currentJourneyPhotos.length > 0 ? (
//                         <View style={styles.grid}>
//                             {currentJourneyPhotos.map((photo: any) => (
//                                 <TouchableOpacity
//                                     key={photo.id}
//                                     activeOpacity={0.8}
//                                     onPress={() => navigation.navigate('PhotoPreview', { photoData: photo })}
//                                 >
//                                     <Image source={{ uri: photo.uri }} style={styles.thumbnail}/>
//                                 </TouchableOpacity>
//                             ))}
//                         </View>
//                     ) : (
//                         <Text style={styles.innerText}>No photos yet - add some with the camera.</Text>
//                     )}
//                 </View>

//                 <View style={styles.button}>
//                     <CustomButton
//                         title='Add photo from camera' variant="primary"
//                         onPress={() => navigation.navigate('CameraScreen', {
//                             origin: 'SaveJourney',
//                             journeyTitle: currentJourneyId, journeyId: currentJourneyId
//                         })} />

//                     <CustomButton title='View gallery' variant="tertiary" onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Gallery' })} />
//                     <CustomButton title='Delete journey' variant="secondary" onPress={handleDelete} />
//                 </View>
//             </ScrollView>
//         </View>
//     );
// };

// export default SaveJourney;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#f7f6f2',
//     },
//     overline: {
//         fontSize: 14,
//         letterSpacing: 0.5,
//         marginBottom: 4,
//     },
//     title: {
//         fontSize: 26,
//         lineHeight: 36,
//         fontFamily: 'System',
//         fontWeight: 'bold',
//         marginBottom: 4,
//     },
//     subtitle: {
//         fontSize: 14,
//         marginBottom: 20,
//     },
//     card: {
//         backgroundColor: "white",
//         borderRadius: 26,
//         justifyContent: "center",
//         padding: 20,
//     },
//     cardtext: {
//         color: "black",
//         fontWeight: 'bold',
//         fontSize: 18,
//     },
//     text: {
//         fontSize: 20,
//         fontWeight: 'bold',
//         marginTop: 10,
//         marginBottom: 16,
//     },
//     innerText: {
//         fontSize: 14,
//         marginBottom: 18,
//     },


//     grid: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         gap: 12,
//         marginTop: 12,
//     },

//     thumbnail: {
//         width: 72,
//         height: 72,
//         borderRadius: 16,
//         resizeMode: 'cover',
//         backgroundColor: '#EAEAEA',
//     },

//     photoContainer: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: 'center'
//     },

//     button: {
//         marginTop: 20,
//         marginBottom: 40
//     },

// });
