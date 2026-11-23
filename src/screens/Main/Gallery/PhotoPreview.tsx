import { StyleSheet, Text, View, Pressable, Image } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react'

import { BackButton } from '@/components'
import { useGallery } from '@/hooks';
import { useNetworkContext } from '@/context/NetworkContext';

const PhotoPreview = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const photoItem = route.params?.photoData;

  const { removePhoto } = useGallery();

  const {isConnected} = useNetworkContext();

  const handleDelete = () => {
    if (photoItem?.id) {
      if(!isConnected) return;
      removePhoto(photoItem.id);
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <BackButton color="white" onPress={() => navigation.goBack()} />
        <View>
          <Text style={styles.title}> Photo</Text>
        </View>
        <Pressable onPress={handleDelete}>
          <Text style={styles.subtitle}>Delete</Text>
        </Pressable>
      </View>

      <View >
        {photoItem?.uri ? (
          <Image source={{ uri: photoItem.uri }} style={styles.previewImage} />
        ) : (
          <Text style={styles.errorText}>No preview image available</Text>
        )}
      </View>
    </View>
  )
}

export default PhotoPreview

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090909ec',
  },

  inner: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 60,
    padding: 20,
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

  previewImage: {
    width: '100%',
    height: '90%',
    resizeMode: 'contain',
  },

  errorText: {
    color: '#8E8E93',
    fontSize: 16,
  },

})