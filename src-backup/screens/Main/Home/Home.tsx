import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Card, GuestPrompt, ProductCard, SectionHeader } from '@/components';
import {  useJourney, useProduct } from '@/hooks';
import { AdventureCard, GridSection, ImageHeader } from './components';
import { useUserContext } from '@/context/UserContext';

const Home = ({ navigation }: any) => {
  const { isLoggedIn, profile } = useUserContext();
  // const profile = useAppSelector((state) => state.user.profile);
  const { products } = useProduct();
  const homeProducts = Array.isArray(products) ? products.slice(0, 2) : [];

  // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);
  const [showGuestPopup, setShowGuestPopup] = useState(false);

  const { journey: journeys } = useJourney();
  const latestJourney = isLoggedIn ? journeys?.[0] : undefined;

  return (
    <View style={styles.container}>
      <SectionHeader overline="YOUR SPACE" title='Welcome back' />
      <ScrollView style={styles.view}>
        <Text style={styles.overline}>YOUR NEXT CHAPTER</Text>
        <Text style={styles.title}>
          {isLoggedIn ? `Hey, ${profile?.name || 'there'} ready to roam?` : 'Ready to roam?'}
        </Text>
        <Text style={styles.subtitle}>Make space for a little discovery today.</Text>

        <ImageHeader />
        <GridSection />

        <View style={styles.header}>
          <Text style={styles.heading}>Your adventures</Text>
          <TouchableOpacity activeOpacity={0.2} onPress={() => navigation.navigate("Adventures")}>
            <Text style={{ fontSize: 18 }}>See all</Text>
          </TouchableOpacity>
        </View>

        {!latestJourney ? (
          <Card
            subtitle= "No journeys yet - create one to start your journal."
            buttonText="+ Create a journey"
            onPress={() => {
              if (!isLoggedIn) {
                setShowGuestPopup(true);
              } else {
                navigation.navigate('CreateJourney');
              }
            }}
          />
        ) : (
          <AdventureCard journey={latestJourney} />
        )}

        <View style={styles.header}>
          <Text style={styles.heading}>Travel Essentials</Text>
          <TouchableOpacity activeOpacity={0.2} onPress={() => navigation.navigate("Essentials")}>
            <Text style={{ fontSize: 18 }}>Browse</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.productgrid}>
          {homeProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              navigation={navigation}
              variant="home"
            />
          ))}
        </View>

      </ScrollView>

      <GuestPrompt
        visible={showGuestPopup}
        variant='journey'
        onClose={() => setShowGuestPopup(false)}
      />
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f6f2',
    // backgroundColor:"red",
  },

  innerContainer: {
    paddingHorizontal: 20,
  },

  view: {
    padding: 20,
  },

  overline: {
    fontSize: 14,
    letterSpacing: 0.5,
    marginBottom: 4,
  },

  title: {
    fontSize: 30,
    lineHeight: 36,
    fontFamily: 'System',
    fontWeight: 'bold',
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
    fontFamily: 'System',
    fontWeight: 'normal',
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 20,
  },

  heading: {
    fontSize: 18,
    fontWeight: 600,
  },

  productgrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 40,
  }
})