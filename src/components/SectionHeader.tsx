// import { useAppSelector } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useUserContext } from '@/context/UserContext';
import { useNotifications } from '@/hooks';

export const SectionHeader = ({ overline, title, subtitle, profileImage }: any) => {
  const navigation = useNavigation<any>();

  const { isLoggedIn, profile } = useUserContext();

  const { unreadCount } = useNotifications();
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

          <View style={styles.rightContainer}>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() =>navigation.navigate('Notifications')}
              activeOpacity={0.7}
            >
              <Ionicons name="notifications-outline" size={30} color="#2E4A28"/>

              {/* {unreadCount > 0 && (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </Text>
                </View>
              )} */}
            </TouchableOpacity>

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
    backgroundColor: "#e0e7d9",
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





titleContainer: {
  flex: 1,
},

rightContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  // gap: 16,
},

notificationButton: {
  width: 42,
  height: 48,
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
},

notificationBadge: {
  position: 'absolute',
  top: 0,
  right: -3,
  minWidth: 18,
  height: 18,
  borderRadius: 10,
  backgroundColor: '#E53935',
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 4,
},

notificationBadgeText: {
  color: '#FFFFFF',
  fontSize: 10,
  fontWeight: 'bold',
},

})