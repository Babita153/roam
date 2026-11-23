// import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import { CustomButton, CustomInput } from '@/components';

export const SignIn = ({ data, updateData, onSubmit,   onContinueAsGuest, errors }: any) => {
  // const navigation = useNavigation<any>();

  const hasErrors = errors?.email || errors?.password;
  const [isSecure, setIsSecure] = useState(true);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.heading}>Welcome back.</Text>
        <Text style={styles.subheading}>Sign in to return to your travel journal.</Text>
      </View>

      {hasErrors && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>Please fix the highlighted fields to continue.</Text>
        </View>
      )}

      <CustomInput
        label="Email address"
        required
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={data.email}
        onChangeText={(val: string) => updateData('email', val)}
        error={errors?.email}
      />

      <CustomInput
        label='Password'
        required
        placeholder='At least 8 characters'
        autoCapitalize='none'
        value={data.password}
        onChangeText={(val: string) => updateData('password', val)}
        error={errors?.password}
        secureTextEntry={isSecure}
        onToggleSecure={() => setIsSecure(!isSecure)}
      />

      <View style={{ marginBottom: 40, }}>
        <CustomButton title='Sign In' onPress={onSubmit} />
        <Text style={styles.subheading}>Forgot password? Use the reset link we email you after you create an account.</Text>
        <CustomButton title='Continue without an account' variant="secondary" onPress={ onContinueAsGuest} />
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
    marginTop: 20,
    marginBottom: 20,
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
})
