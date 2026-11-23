import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View, Text, FlatList, } from 'react-native';
import { useState } from 'react';

import { Card, CustomButton, SectionHeader, GuestPrompt } from '@/components';
import { CountCard, JourneyCard } from './components';
import { useJourney, } from '@/hooks';
import { useUserContext } from '@/context/UserContext';
import { useNetworkContext } from '@/context/NetworkContext';

const Adventures = () => {
  const navigation = useNavigation<any>();
  const { journey } = useJourney();

  const { isLoggedIn} = useUserContext();
  const {isConnected} = useNetworkContext();
  
  // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);
  const [showGuestPopup, setShowGuestPopup] = useState(false);

  const displayedJourneys = isLoggedIn ? journey : [];

  const handleJourney = () => {
    if (!isLoggedIn) {
      setShowGuestPopup(true);
    } else {
      if(!isConnected) return;
      navigation.navigate('CreateJourney');
    }
  };

  const empty = () => {
    return (
      <Card
        title="No journeys yet"
        subtitle="Create a journey, then add photos from the camera or from the journey itself."
        buttonText="Create Journey"
        onPress={handleJourney}
      />
    );
  };

  return (
    <View style={styles.container}>
      <SectionHeader overline="YOUR SPACE" title="My Adventures" subtitle="Your journeys, collected in one place." />

      <View style={styles.inner}>
        {displayedJourneys.length > 0 && (
          <View style={{ alignItems: 'flex-end' }}>
            <CustomButton title="New" variant="primary" width="20%" onPress={handleJourney}/>
          </View>
        )}

        <FlatList
          data={displayedJourneys}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item, index }) => (<JourneyCard item={item} index={index} />)}
          ListHeaderComponent={<CountCard />}
          ListEmptyComponent={empty}
        />

      </View>

      <GuestPrompt visible={showGuestPopup} variant='journey' onClose={() => setShowGuestPopup(false)}/>
    </View>
  )
}

export default Adventures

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

  listContent: {
    paddingBottom: 24,
    gap: 20,
  },

})
