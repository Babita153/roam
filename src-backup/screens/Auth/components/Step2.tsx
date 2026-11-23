import { StyleSheet, Text, View } from 'react-native';
import { useEffect } from 'react';

import { CustomButton, CustomInput, } from '@/components';
import { inputText } from '@/utils/textUtils';
import { EditPhoto } from '@/screens/Main/Profile/components';

export const Step2 = ({ data, updateData, onNext, onSkip }: any) => {

  useEffect(() => {
    if (!data.country) {
      updateData('country', 'India');
    }
  }, []);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.heading}>A little about you</Text>
        <Text style={styles.subheading}>Step 2 of 4 . Optional - you can change these later.</Text>
      </View>

      <EditPhoto
        profileImage={data.profileImage}
        onImageChange={(uri) => updateData('profileImage', uri)}
      />

      <CustomInput
        label="Phone number (optional)"
        placeholder='+91 9676543210'
        keyboardType='phone-pad'
        maxLength={10}
        value={data.phone}
        onChangeText={val => updateData('phone', val)}
      />

      <CustomInput
        label="Home city"
        placeholder="e.g. Chandigarh"
        value={data.city}
        onChangeText={val => updateData('city', inputText(val))}
      />

      <CustomInput
        label='Country'
        placeholder='Your country'
        value={data.country}
        onChangeText={val => updateData('country', inputText(val))}
      />

      <View style={{ marginBottom: 60 }}>
        <CustomButton title='Continue' onPress={onNext} />
        <CustomButton title='Skip preferences for now' variant="secondary" onPress={onSkip} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
  },
  heading: {
    fontSize: 26,
    lineHeight: 32,
    fontFamily: 'System',
    fontWeight: 'bold',
  },
  subheading: {
    fontSize: 14,
    marginTop: 10,
    marginBottom: 20,
    lineHeight: 20,
    fontFamily: 'System',
    fontWeight: 'normal',
  }
})