import { FlatList, Pressable, StyleSheet, Text, View, Image } from 'react-native'
import { useState } from 'react'

import { SectionHeader, CustomButton, Card, GuestPrompt } from '@/components'
import { useGallery } from '@/hooks'
import { useUserContext } from '@/context/UserContext'
import { useNetworkContext } from '@/context/NetworkContext'

const Gallery = ({ navigation }: any) => {
  const { photos } = useGallery();

  const {isLoggedIn} = useUserContext();
  const {isConnected} = useNetworkContext();
  // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);
  const [showGuestPopup, setShowGuestPopup] = useState(false);

  const displayedPhotos = isLoggedIn ? photos : [];
  const count = isLoggedIn ? photos.length : 'No';

  const photo = ({ item }: { item: any }) => {
    return (
      <Pressable style={styles.photoCard} onPress={() => navigation.navigate('PhotoPreview', { photoData: item })}>
        <Image source={{ uri: item.uri }} style={styles.photo} />
        <View style={styles.captionArea}>
          <Text style={styles.caption}>{item.title}</Text>
        </View>
      </Pressable>
    )
  };

  const header = () => {
    return (
      <View style={styles.card1}>
        <Text style={styles.text}>{count}<Text style={styles.innertext}> photos</Text></Text>
      </View>
    )
  };

  const empty = () => {
    return (
      <Card
        title="No photos yet"
        subtitle="Tap to take a photo."
        // onPress={() => {
        //   if (!isLoggedIn) {
        //     setShowGuestPopup(true);
        //   } else {
        //     if(!isConnected) return;
        //     navigation.navigate('CreateJourney');
        //   }
        // }}
      />
    )
  };

  return (
    <View style={styles.container}>
      <SectionHeader overline="YOUR SPACE" title="Gallery" subtitle="Your photos, ready when you are." />
      <View style={styles.inner}>
        <View style={{ alignItems: 'flex-end' }}>
          <CustomButton
            title='Take a photo'
            width="36%"
            onPress={() => {
              if (!isLoggedIn) {
                setShowGuestPopup(true);
              } else {
                if(!isConnected) return;
                navigation.navigate('CameraScreen');
              }
            }}
          />
        </View>


        <FlatList
          data={displayedPhotos}
          numColumns={2}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          renderItem={photo}
          ListHeaderComponent={header}
          ListEmptyComponent={empty}
        />
      </View>

      <GuestPrompt
        visible={showGuestPopup}
        variant='gallery'
        onClose={() => setShowGuestPopup(false)}
      />
    </View>
  )
}

export default Gallery

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f6f2',
  },

  inner: {
    padding: 20,
    gap: 20,
    flex: 1,
  },

  card1: {
    backgroundColor: "#e0e7d9",
    padding: 20,
    borderRadius: 18,
  },

  text: {
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'System',
  },

  innertext: {
    fontSize: 16,
    marginBottom: 10,
    letterSpacing: 0.3,
    lineHeight: 22,
    fontFamily: 'System',
    fontWeight: 'normal',
  },

  photoCard: {
    width: '48%',
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
  },

  photo: {
    height: 140,
    width: "100%"
  },

  captionArea: {
    padding: 16,
    alignSelf: "center",
  },

  caption: {
    fontSize: 12,
    color: '#555',
  },

  row: {
    justifyContent: 'space-between',
    // backgroundColor:"red",
  },

  listContent: {
    paddingBottom: 24,
    gap: 20,
  },
})