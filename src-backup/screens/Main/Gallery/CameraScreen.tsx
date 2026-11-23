import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { CameraView } from 'expo-camera';
import { Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { BackButton, LocationOverlay } from '@/components';
import { useCamera, useLocation } from '@/hooks';

const CameraScreen = ({ route }: any) => {
  const navigation = useNavigation<any>();
  
  const { 
    cameraRef, 
    facing, 
    hasPermission, 
    processing, 
    handleOpenGallery, 
    handleFlip, 
    handleCapture,
    latestImage 
  } = useCamera({ navigation, route });

  const { location, getCurrentLocation } = useLocation();

  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  if (!hasPermission) {
    return (
      <View style={[styles.container, styles.center, { padding: 20 }]}>
        <Text style={[styles.title, { textAlign: 'center', marginBottom: 20 }]}>
          Camera permission is required to take photos.
        </Text>
        <BackButton color="white" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <BackButton color="white" onPress={() => navigation.goBack()} />
        <View>
          <Text style={styles.title}>Camera</Text>
        </View>
      </View>

      <View style={styles.cameraArea}>
        <CameraView style={{ flex: 1 }} mode="picture" facing={facing} ref={cameraRef} />
        
        {location && (
          <View pointerEvents="none" style={styles.locationPreview}>
            <LocationOverlay location={location} />
          </View>
        )}
      </View>

      <View style={styles.bottom}>
        <Pressable onPress={handleFlip}>
          <Ionicons name="camera-reverse-outline" size={30} color="#fff" />
        </Pressable>

        <Pressable style={styles.shutterOuter} onPress={handleCapture} disabled={processing}>
          <View style={styles.shutterInner} />
        </Pressable>

        <Pressable onPress={handleOpenGallery}>
          {latestImage ? (
            <Image source={{ uri: latestImage }} style={styles.thumbnail} />
          ) : (
            <Ionicons name="images-outline" size={26} color="#fff" />
          )}
        </Pressable>
      </View>
    </View>
  );
};

export default CameraScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090909ec',
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  inner: {
    flexDirection: "row",
    gap: 80,
    marginTop: 60,
    marginBottom: 20,
    padding: 18,
  },

  title: {
    fontSize: 20,
    fontFamily: 'System',
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 18,
    fontFamily: 'System',
    fontWeight: 'normal',
    color: '#FFFFFF',
  },

  cameraArea: {
    flex: 1,
    backgroundColor: '#000000',
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 24,
    marginTop: 14,
    marginBottom: 30,
    // backgroundColor:"red",
  },

  shutterOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 4,
    borderColor: '#777777',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  shutterInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
  },

  locationPreview: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 55,
    alignItems: 'center',
    zIndex: 2,
  },


  thumbnailButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#222222',
    overflow: 'hidden', 
  },

  thumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
  },
});
