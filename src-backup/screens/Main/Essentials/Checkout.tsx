import React, { useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';

import { SectionHeader, BackButton } from '@/components';
import { useCart, useLocation } from '@/hooks';
import { CartFooter, Address } from './components';

const Checkout = ({ navigation }: any) => {
  const { cartTotal } = useCart();
  const { location, handleLocation } = useLocation();
  const safeCartTotal = Number(cartTotal) || 0;

  const [selectedAddress, setSelectedAddress] = useState('');

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <SectionHeader overline="YOUR SPACE" title="Checkout" subtitle="Your gear, ready for the next trip." />

      <View style={{ padding: 20 }}>
        <BackButton onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('AddCart');
            }
          }} />

        <Address
          gpsAddress={location?.address}
          onGetLocation={handleLocation}
          onAddressChange={setSelectedAddress}
        />

        <CartFooter cartTotal={safeCartTotal} selectedAddress={selectedAddress} />
      </View>
    </ScrollView>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f6f2' },
});


