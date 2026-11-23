// import { useAppSelector } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useUserContext } from '@/context/UserContext';

export const SectionHeader = ({ overline, title, subtitle, profileImage }: any) => {
  const navigation = useNavigation<any>();

  const { isLoggedIn, profile } = useUserContext();

  // const { isLoggedIn } = useAppSelector((state: any) => state.user || {});
  // const profile = useAppSelector((state: any) => state.user.profile);
  const activeImage = profileImage !== undefined ? profileImage : profile?.profileImage;
  const initial = profile?.name ? profile?.name.trim().charAt(0).toUpperCase() : '';

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.top}>
          <View>
            <Text style={styles.overline}>{overline}</Text>
            <Text style={styles.title}>{title}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('BottomTabNavigator', { screen: "Profile" })} activeOpacity={0.2}>
            {activeImage ? (
              <Image source={{ uri: activeImage }} style={styles.image} />
            ) : (
              <View style={styles.imageContainer}>
                {initial ? (
                  <Text style={styles.initialText}>{initial}</Text>
                ) : (
                  <Ionicons name="person" size={22} color="#A0A0A0" />
                )}
              </View>
            )}
          </TouchableOpacity>
        </View>

        {subtitle && (<Text style={styles.subtitle}>{subtitle}</Text>)}

        {!isLoggedIn && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Browsing as guest</Text>
          </View>
        )}

      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: '#f7f6f2',
  },

  innerContainer: {
    paddingHorizontal: 10,
    width: "100%",
  },

  top: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  overline: {
    fontSize: 14,
    letterSpacing: 0.5,
  },

  title: {
    fontSize: 28,
    lineHeight: 34,
    fontFamily: 'System',
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 12,
  },

  image: {
    width: 48,
    height: 48,
    borderRadius: 30,
  },

  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor:"#e0e7d9",
    justifyContent: 'center',
    alignItems: 'center',
  },

  initialText: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  badge: {
    backgroundColor: '#e0e7d9',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 8,
    marginBottom: 4,
  },

  badgeText: {
    color: '#2E4A28',
    fontSize: 13,
    fontWeight: 'bold',
  },
})