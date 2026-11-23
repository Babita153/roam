import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

type EditPhotoProps = {
    profileImage: string | null;
    onImageChange: (uri: string) => void;
}

export const EditPhoto = ({ profileImage, onImageChange }: EditPhotoProps) => {

    const openGallery = async() => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert('Permission Required', 'Please allow gallery permission.');
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync();
        if (!result.canceled) {
            const uri = result.assets[0]?.uri;
            if (uri) {
                // dispatch(completeProfile({ profileImage: uri }));
                onImageChange(uri);
            }
        }
    };

    const openCamera = async () => {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            Alert.alert('Permission Required', 'Please allow camera permission.');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            quality: 0.8,
            allowsEditing: true,
            aspect: [1, 1],
        });

        if (!result.canceled) {
            const uri = result.assets[0]?.uri;
            if (uri) {
                // dispatch(completeProfile({ profileImage: uri }));
                onImageChange(uri);
            }
        }
    };

    return (
        <Pressable style={styles.innercard}
            onPress={() => {
                Alert.alert('Change Profile Photo',
                    'Choose an option',
                    [
                        { text: 'Camera', onPress: openCamera, },
                        { text: 'Gallery', onPress: openGallery, },
                        { text: 'Cancel', style: 'cancel' },
                    ],
                );
            }} >

            {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.profileImage} />
            ) : (
                <View style={styles.image}>
                    <View style={styles.icon}>
                        <Ionicons name="add" size={24} color="#A0A0A0" />
                    </View>
                </View>
            )}

            <View>
                <Text style={styles.title}>Add a photo</Text>
                <Text style={styles.subtitle}>Optional . tap the avatar to add</Text>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    innercard: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        padding: 20,
        // backgroundColor: "red"
    },

    image: {
        backgroundColor: "#FFFFFF",
        borderRadius: 25,
        height: "100%",
        width: "16%",
        borderWidth: 1,
        borderStyle: "dashed",
    },

    icon: {
        alignItems: "center",
        marginTop: 12,
        // backgroundColor: "yellow"
    },

    title: {
        fontSize: 16,
        // fontWeight: '700',
        lineHeight: 22,
        fontFamily: 'System',
        fontWeight: 'bold',
        marginBottom: 6,
    },

    subtitle: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: 'System',
        fontWeight: 'normal',
        // marginBottom: 20,
    },

    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },

})