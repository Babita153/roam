import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// import { useAppDispatch, useAppSelector } from '@/hooks';
// import { clearUserSession } from '@/screens/redux/userSlice';
import { ButtonGrid, Details, Guest, InfoCard, Preferences } from './components';
import { CustomButton, SectionHeader } from '@/components';
import { useUserContext } from '@/context/UserContext';
import { useNetworkContext } from '@/context/NetworkContext';


const Profile = () => {
  // const dispatch = useAppDispatch();
  // const { isLoggedIn } = useAppSelector((state: any) => state.user || {});
  // const profile = useAppSelector((state: any) => state.user.profile);

  const navigation = useNavigation<any>();
  const { isLoggedIn, profile, clearUserSession } = useUserContext();
  const { isConnected } = useNetworkContext();

  const handleButton = () => {
    if (!isConnected) return;
    navigation.navigate('EditProfile');
  };

  const handleSignOut = () => {
    if (!isConnected) return;
    clearUserSession();
  };

  if (!isLoggedIn) {
    return (
      <View style={styles.container}>
        <SectionHeader overline="YOUR SPACE" title="Your profile" subtitle="A little about the person behind the passport." />

        <ScrollView contentContainerStyle={styles.inner}>
          <Guest />
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SectionHeader overline="YOUR SPACE" title="Your profile" subtitle="A little about the person behind the passport." />

      <ScrollView contentContainerStyle={styles.inner}>
        <View>
          <InfoCard profileImage={profile?.profileImage} name={profile?.name} email={profile?.email} country={profile?.country} />

          <CustomButton title='Edit profile' variant="primary" onPress={handleButton} />
          <CustomButton
            title="Messages"
            variant="secondary"
            onPress={() => navigation.navigate('ChatList')}
          />

          <Details data={profile} />
          <Preferences trips={profile?.trips} interests={profile?.interests} />

          <View style={styles.bottomContainer}>
            <ButtonGrid />
            <CustomButton title='Sign out' variant="secondary" onPress={handleSignOut} />
            {/* <CustomButton title='Sign out' variant="secondary" onPress={() => {dispatch(clearUserSession())}} /> */}
          </View>
        </View>

      </ScrollView>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f6f2',
  },

  inner: {
    padding: 20,
  },

  bottomContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
})