import { StyleSheet, Text, View } from 'react-native';
import Checkbox from 'expo-checkbox';
// import { useNavigation } from '@react-navigation/native';

import { CustomButton, CustomInput } from '@/components';
import { useState } from 'react';
import { inputText, removeAllSpaces } from '@/utils/textUtils';

export const Step1 = ({ data, updateData, onNext, errors, onContinueasGuest }: any) => {
  // const navigation = useNavigation<any>();
  const hasErrors = errors?.name || errors?.email || errors?.password;

  const [isSecure, setIsSecure] = useState(true);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.heading}>Let's get to know you</Text>
        <Text style={styles.subheading}>Step 1 of 4 . Required details to create your account.</Text>
      </View>

      {hasErrors && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>Please fix the highlighted fields to continue.</Text>
        </View>
      )}

      <CustomInput
        label="Full name"
        required
        placeholder='e.g. Alex Morgan'
        value={data.name}
        onChangeText={(val: string) => updateData('name', inputText(val))}
        error={errors?.name}
      />

      <CustomInput
        label="Email address"
        required
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={data.email}
        onChangeText={(val: string) => updateData('email', removeAllSpaces(val))}
        error={errors?.email}
      />

      <CustomInput
        label='Password'
        required
        placeholder='At least 8 characters'
        autoCapitalize='none'
        value={data.password}
        onChangeText={(val: string) => updateData('password', removeAllSpaces(val))}
        error={errors?.password}
        secureTextEntry={isSecure}
        onToggleSecure={() => setIsSecure(!isSecure)}
      />

      <View style={styles.checkboxWrapper}>
        <Checkbox
          style={styles.checkbox}
          value={data.acceptedTerms}
          onValueChange={(value) => updateData('acceptedTerms', value)}
          color={data.acceptedTerms ? '#263A35' : undefined}
        />

        <Text style={styles.checkboxLabel}>
          I agree to the{' '}
          <Text style={styles.legalLink}>Terms & Conditions</Text>
        </Text>
      </View>

      <Text style={styles.subheading}>Name, email, and password are required. You can add the rest later.</Text>

      <View style={{ marginBottom: 60 }}>
        <CustomButton title='Continue Setup' onPress={onNext} />
        <CustomButton title='Continue without an account' variant="secondary" onPress={onContinueasGuest} />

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
  },

  errorBanner: {
    backgroundColor: '#FDF2F2',
    borderWidth: 1,
    borderColor: 'red',
    borderRadius: 10,
    padding: 8,
    marginBottom: 20,
    width: "70%",
    alignItems: "center",
  },
  errorBannerText: {
    fontSize: 10,
    color: 'red',
    fontWeight: '500',
  },

  checkboxWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
  },
  checkboxLabel: {
    marginLeft: 12,
    fontSize: 14,
    lineHeight: 18,
    fontFamily: 'System',
    color: '#7e7d78',
  },
  legalLink: {
    color: '#263A35',
    fontWeight: '600',
  },
})
