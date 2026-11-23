
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { CustomButton, CustomInput } from '@/components';

export const SignIn = ({
  data,
  updateData,
  onSubmit,
  onContinueAsGuest,
  onGoogleLogin,
  sendPhoneOTP,
  verifyPhoneOTP,
  onPhoneLoginSuccess,
  errors,
}: any) => {
  const [isSecure, setIsSecure] = useState(true);
  const [loginMode, setLoginMode] = useState<'email' | 'phone'>('email');

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmation, setConfirmation] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  const hasErrors = errors?.email || errors?.password;

  // Send OTP
  const handleSendOTP = async () => {
    if (!phone.trim()) {
      Alert.alert('Phone Required', 'Please enter your phone number.');
      return;
    }

    const digits = phone.replace(/\D/g, '');

    const formattedPhone =
      phone.trim().startsWith('+')
        ? phone.trim()
        : `+91${digits}`;

    if (!/^\+[1-9]\d{7,14}$/.test(formattedPhone)) {
      Alert.alert('Invalid Number', 'Please enter a valid phone number.');
      return;
    }

    try {
      setLoading(true);

      const result = await sendPhoneOTP(formattedPhone);

      setConfirmation(result);

      Alert.alert(
        'OTP Sent',
        'A verification code has been sent to your phone.'
      );
    } catch (error: any) {
      Alert.alert('OTP Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async () => {
    if (!otp.trim() || otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit OTP.');
      return;
    }

    try {
      setLoading(true);

      await verifyPhoneOTP(confirmation, otp.trim());

      onPhoneLoginSuccess?.();
    } catch (error: any) {
      Alert.alert('Verification Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await onGoogleLogin();
    } catch (error: any) {
      Alert.alert('Google Sign-In Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome back.</Text>

      <Text style={styles.subheading}>
        Sign in to return to your travel journal.
      </Text>

      {/* Login mode selection */}
      <View style={styles.modeContainer}>
        <Text
          style={[
            styles.modeText,
            loginMode === 'email' && styles.activeMode,
          ]}
          onPress={() => {
            setLoginMode('email');
            setConfirmation(null);
          }}
        >
          Email
        </Text>

        <Text
          style={[
            styles.modeText,
            loginMode === 'phone' && styles.activeMode,
          ]}
          onPress={() => {
            setLoginMode('phone');
            setConfirmation(null);
          }}
        >
          Phone OTP
        </Text>
      </View>

      {loginMode === 'email' ? (
        <>
          {hasErrors && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>
                Please fix the highlighted fields to continue.
              </Text>
            </View>
          )}

          <CustomInput
            label="Email address"
            required
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={data.email}
            onChangeText={(val: string) =>
              updateData('email', val)
            }
            error={errors?.email}
          />

          <CustomInput
            label="Password"
            required
            placeholder="At least 8 characters"
            autoCapitalize="none"
            value={data.password}
            onChangeText={(val: string) =>
              updateData('password', val)
            }
            error={errors?.password}
            secureTextEntry={isSecure}
            onToggleSecure={() => setIsSecure(!isSecure)}
          />

          <CustomButton
            title="Sign In"
            onPress={onSubmit}
          />

          <Text style={styles.subheading}>
            Forgot password? Use the password reset option when
            available.
          </Text>
        </>
      ) : (
        <>
          <CustomInput
            label="Mobile number"
            required
            placeholder="+91 9876543210"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          {!confirmation ? (
            <CustomButton
              title={loading ? 'Sending OTP...' : 'Send OTP'}
              onPress={handleSendOTP}
            />
          ) : (
            <>
              <CustomInput
                label="Enter OTP"
                required
                placeholder="Enter 6-digit OTP"
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
              />

              <CustomButton
                title={loading ? 'Verifying...' : 'Verify OTP'}
                onPress={handleVerifyOTP}
              />

              <Text
                style={styles.link}
                onPress={() => {
                  setConfirmation(null);
                  setOtp('');
                }}
              >
                Change phone number
              </Text>
            </>
          )}
        </>
      )}

      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.divider} />
      </View>

      <CustomButton
        title="Continue with Google"
        variant="secondary"
        onPress={handleGoogleLogin}
      />

      <View style={{ marginTop: 20 }}>
        <CustomButton
          title="Continue without an account"
          variant="secondary"
          onPress={onContinueAsGuest}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: 'bold',
  },
  subheading: {
    fontSize: 14,
    marginTop: 20,
    marginBottom: 20,
  },
  modeContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  modeText: {
    flex: 1,
    textAlign: 'center',
    paddingVertical: 12,
    color: '#777',
    fontWeight: '600',
  },
  activeMode: {
    color: '#263A35',
    borderBottomWidth: 2,
    borderBottomColor: '#263A35',
  },
  errorBanner: {
    backgroundColor: '#FDF2F2',
    borderWidth: 1,
    borderColor: 'red',
    borderRadius: 10,
    padding: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  errorBannerText: {
    fontSize: 10,
    color: 'red',
    fontWeight: '500',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },
  orText: {
    marginHorizontal: 12,
    color: '#777',
  },
  link: {
    color: '#263A35',
    textAlign: 'center',
    marginTop: 16,
    fontWeight: '600',
  },
});



// // import { useNavigation } from '@react-navigation/native';
// import { StyleSheet, Text, View } from 'react-native';
// import { useState } from 'react';

// import { CustomButton, CustomInput } from '@/components';

// export const SignIn = ({ data, updateData, onSubmit,   onContinueAsGuest, errors }: any) => {
//   // const navigation = useNavigation<any>();

//   const hasErrors = errors?.email || errors?.password;
//   const [isSecure, setIsSecure] = useState(true);

//   return (
//     <View style={styles.container}>
//       <View>
//         <Text style={styles.heading}>Welcome back.</Text>
//         <Text style={styles.subheading}>Sign in to return to your travel journal.</Text>
//       </View>

//       {hasErrors && (
//         <View style={styles.errorBanner}>
//           <Text style={styles.errorBannerText}>Please fix the highlighted fields to continue.</Text>
//         </View>
//       )}

//       <CustomInput
//         label="Email address"
//         required
//         placeholder="you@example.com"
//         keyboardType="email-address"
//         autoCapitalize="none"
//         value={data.email}
//         onChangeText={(val: string) => updateData('email', val)}
//         error={errors?.email}
//       />

//       <CustomInput
//         label='Password'
//         required
//         placeholder='At least 8 characters'
//         autoCapitalize='none'
//         value={data.password}
//         onChangeText={(val: string) => updateData('password', val)}
//         error={errors?.password}
//         secureTextEntry={isSecure}
//         onToggleSecure={() => setIsSecure(!isSecure)}
//       />

//       <View style={{ marginBottom: 40, }}>
//         <CustomButton title='Sign In' onPress={onSubmit} />
//         <Text style={styles.subheading}>Forgot password? Use the reset link we email you after you create an account.</Text>
//         <CustomButton title='Continue without an account' variant="secondary" onPress={ onContinueAsGuest} />
//       </View>
//     </View>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//   },
//   heading: {
//     fontSize: 26,
//     lineHeight: 32,
//     fontFamily: 'System',
//     fontWeight: 'bold',
//   },
//   subheading: {
//     fontSize: 14,
//     marginTop: 20,
//     marginBottom: 20,
//   },

//   errorBanner: {
//     backgroundColor: '#FDF2F2',
//     borderWidth: 1,
//     borderColor: 'red',
//     borderRadius: 10,
//     padding: 8,
//     marginBottom: 20,
//     width: "70%",
//     alignItems: "center",
//   },
//   errorBannerText: {
//     fontSize: 10,
//     color: 'red',
//     fontWeight: '500',
//   },
// })
