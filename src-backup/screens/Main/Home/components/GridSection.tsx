import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useJourney, useGallery } from '@/hooks';
import { useUserContext } from '@/context/UserContext';

export const GridSection = () => {
  const navigation = useNavigation<any>();
  const { journey } = useJourney();
  const { photos } = useGallery();

  const {isLoggedIn} = useUserContext();

  // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);

  const countPhotos = isLoggedIn ? photos.length : 0;
  const countJourney = isLoggedIn ? journey.length : 0;

  const MENU_ITEMS = [
    {
      id: '1',
      title: 'Take a photo',
      subtitle: 'Camera + location',
      iconName: 'camera',
      iconColor: '#6B6865',
      bgColor: '#F7F0E9',
      screenName: 'CameraScreen',
    },

    {
      id: '2',
      title: 'Your gallery',
      subtitle: `${countPhotos} saved photos`,
      iconName: 'image',
      iconColor: '#7A629B',
      bgColor: '#EEE9F7',
      screenName: 'Gallery',
    },
    {
      id: '3',
      title: 'My Adventures',
      subtitle: `${countJourney} saved journeys`,
      iconName: 'map',
      iconColor: '#4C7A5D',
      bgColor: '#E6F0EA',
      screenName: 'Adventures',
    },

    {
      id: '4',
      title: 'Travel essentials',
      subtitle: 'Gear up and go',
      iconName: 'briefcase',
      iconColor: '#3B6EA5',
      bgColor: '#EBEAE1',
      screenName: 'Essentials',
    },
  ] as const;

  return (
    <View style={styles.gridContainer}>
      {MENU_ITEMS.map((item) => {
        return (
          <Pressable
            key={item.id}
            style={[styles.card, { backgroundColor: item.bgColor }]}
            onPress={() => navigation.navigate(item.screenName)}>
            <View>
              <Ionicons name={item.iconName} size={28} color={item.iconColor} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 20,
  },

  card: {
    width: "48%",
    padding: 20,
    justifyContent: "center",
    alignItems: "flex-start",
    borderRadius: 20,
    marginBottom: 10,
  },

  title: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: 'System',
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
    fontFamily: 'System',
    fontWeight: 'normal',
  },
})