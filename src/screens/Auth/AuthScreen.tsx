
import { useState } from 'react';

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useUserContext } from '@/context/UserContext';

import {
  AuthErrors,
  validateSignIn,
  validateStep1,
  validateStep4,
} from '@/utils/authValidation';

import { BackButton, Header } from '../../components';

import {
  SignIn,
  Step1,
  Step2,
  Step3,
  Step4,
} from './components';

const AuthScreen = ({ navigation, route }: any) => {
  const {
    signupStep1,
    completeProfile,
    signInUser,
    signInWithGoogle,
    sendPhoneOTP,
    verifyPhoneOTP,
  } = useUserContext();

  const [activeTab, setActiveTab] = useState<'SignUp' | 'SignIn'>(
    route.params?.screenMode || 'SignIn'
  );

  const [step, setStep] = useState(1);

  const [errors, setErrors] = useState<AuthErrors>({});

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    city: '',
    country: 'India',
    bio: 'Always looking for a new view.',
    profileImage: '',
    acceptedTerms: false,
    trips: ['Road trips'] as string[],
    interests: ['Photography'] as string[],
  });

  // Continue as guest.
  const handleGuest = () => {
    navigation.getParent()?.navigate('AppNavigator');
  };

  // Update form data.
  const updateFormData = (key: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Save first signup step.
  const handleStep1Submit = async () => {
    const step1Errors = validateStep1(formData);

    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      return;
    }

    if (!formData.acceptedTerms) {
      Alert.alert(
        'Terms & Conditions',
        'Please accept the Terms & Conditions to continue.'
      );
      return;
    }

    try {
      setErrors({});
      await signupStep1(formData);

      Alert.alert(
        'Details Saved',
        'Your signup details have been saved.'
      );
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.message || 'Unable to save your details.'
      );
    }
  };

  // Skip remaining signup steps and continue as guest.
  const handleSkipStep = async () => {
    try {
      setErrors({});
      await signupStep1(formData);

      navigation.getParent()?.reset({
        index: 0,
        routes: [
          {
            name: 'AppNavigator',
            state: {
              routes: [
                {
                  name: 'BottomTabNavigator',
                  state: {
                    routes: [{ name: 'Home' }],
                  },
                },
              ],
            },
          },
        ],
      });
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.message || 'Unable to continue.'
      );
    }
  };

  // Email/password login or signup.
  const handleAuthSubmit = async () => {
    try {
      if (activeTab === 'SignIn') {
        const signInErrors = validateSignIn(formData);

        if (Object.keys(signInErrors).length > 0) {
          setErrors(signInErrors);
          return;
        }

        await signInUser({
          email: formData.email,
          password: formData.password,
        });

        setErrors({});

        // RootNavigator automatically opens AppNavigator.
      } else {
        const step4Errors = validateStep4(formData);

        if (Object.keys(step4Errors).length > 0) {
          setErrors(step4Errors);
          return;
        }

        await completeProfile(formData);

        setErrors({});

        Alert.alert(
          'Sign Up Complete!',
          'Your account has been created successfully.'
        );

        // Firebase auth listener updates RootNavigator.
      }
    } catch (error: any) {
      Alert.alert(
        'Authentication Error',
        error?.message || 'Something went wrong. Please try again.'
      );
    }
  };

  // Google login.
  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();

      setErrors({});

      // RootNavigator handles navigation automatically.
    } catch (error: any) {
      Alert.alert(
        'Google Sign-In Error',
        error?.message || 'Google Sign-In failed.'
      );
    }
  };

  // Phone login success callback.
  const handlePhoneLoginSuccess = () => {
    setErrors({});

    // Firebase auth listener automatically opens AppNavigator.
  };

  // Move to the next signup step.
  const handleNext = async () => {
    let currentStepErrors: AuthErrors = {};

    if (step === 1) {
      currentStepErrors = validateStep1(formData);

      if (Object.keys(currentStepErrors).length > 0) {
        setErrors(currentStepErrors);
        return;
      }

      if (!formData.acceptedTerms) {
        Alert.alert(
          'Terms & Conditions',
          'Please accept the Terms & Conditions to continue.'
        );
        return;
      }

      try {
        await signupStep1(formData);
      } catch (error: any) {
        Alert.alert(
          'Error',
          error?.message || 'Unable to save your details.'
        );
        return;
      }
    }

    setErrors({});

    if (step < 4) {
      setStep((prev) => prev + 1);
    }
  };

  // Go back to the previous step.
  const handleBack = () => {
    setErrors({});

    if (activeTab === 'SignUp' && step > 1) {
      setStep((prev) => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  // Render signup or signin screen.
  const renderStep = () => {
    if (activeTab === 'SignIn') {
      return (
        <SignIn
          data={formData}
          updateData={updateFormData}
          onBack={handleBack}
          onSubmit={handleAuthSubmit}
          onGoogleLogin={handleGoogleLogin}
          sendPhoneOTP={sendPhoneOTP}
          verifyPhoneOTP={verifyPhoneOTP}
          onPhoneLoginSuccess={handlePhoneLoginSuccess}
          onContinueAsGuest={handleGuest}
          errors={errors}
        />
      );
    }

    switch (step) {
      case 1:
        return (
          <Step1
            data={formData}
            updateData={updateFormData}
            onNext={handleNext}
            onSkip={handleStep1Submit}
            onContinueAsGuest={handleGuest}
            errors={errors}
          />
        );

      case 2:
        return (
          <Step2
            data={formData}
            updateData={updateFormData}
            onNext={handleNext}
            onSkip={handleSkipStep}
            onBack={handleBack}
            onContinueAsGuest={handleGuest}
            errors={errors}
          />
        );

      case 3:
        return (
          <Step3
            data={formData}
            updateData={updateFormData}
            onNext={handleNext}
            onSkip={handleSkipStep}
            onBack={handleBack}
            onContinueAsGuest={handleGuest}
            errors={errors}
          />
        );

      case 4:
        return (
          <Step4
            data={formData}
            updateData={updateFormData}
            onBack={handleBack}
            onSubmit={handleAuthSubmit}
            errors={errors}
            navigation={navigation}
          />
        );

      default:
        return (
          <Step1
            data={formData}
            updateData={updateFormData}
            onNext={handleNext}
            onSkip={handleStep1Submit}
            onContinueAsGuest={handleGuest}
            errors={errors}
          />
        );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header />

      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.topBarAlignmentContainer}>
          <BackButton onPress={handleBack} />

          <View style={styles.tabBarContainer}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === 'SignUp' && styles.activeTabButton,
              ]}
              onPress={() => {
                setActiveTab('SignUp');
                setStep(1);
                setErrors({});
              }}
            >
              <Text
                style={[
                  styles.tabButtonText,
                  activeTab === 'SignUp' &&
                    styles.activeTabButtonText,
                ]}
              >
                Sign up
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === 'SignIn' && styles.activeTabButton,
              ]}
              onPress={() => {
                setActiveTab('SignIn');
                setErrors({});
              }}
            >
              <Text
                style={[
                  styles.tabButtonText,
                  activeTab === 'SignIn' &&
                    styles.activeTabButtonText,
                ]}
              >
                Sign in
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View>{renderStep()}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f6f2',
  },

  topBarAlignmentContainer: {
    padding: 16,
  },

  tabBarContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 4,
    width: '100%',
    marginTop: 20,
  },

  tabButton: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },

  activeTabButton: {
    backgroundColor: '#263A35',
  },

  tabButtonText: {
    color: '#7e7d78',
    fontWeight: '600',
    fontSize: 15,
  },

  activeTabButtonText: {
    color: '#fff',
  },
});






// import { useState } from 'react';
// import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// import { useUserContext } from '@/context/UserContext';
// // import { useAppDispatch } from '@/hooks';
// // import { completeProfile, signInUser, signupStep1 } from '@/screens/redux/userSlice';
// import { AuthErrors, validateSignIn, validateStep1, validateStep4 } from '@/utils/authValidation';
// import { BackButton, Header, } from '../../components';
// import { SignIn, Step1, Step2, Step3, Step4 } from './components';

// const AuthScreen = ({ navigation, route }: any) => {
//   const { signupStep1, completeProfile, signInUser } = useUserContext();

//   // const dispatch = useAppDispatch();
//   const [activeTab, setActiveTab] = useState<'SignUp' | 'SignIn'>(route.params?.screenMode || "SignIn");
//   const [step, setStep] = useState(1);
//   const [errors, setErrors] = useState<AuthErrors>({});

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     phone: '',
//     city: '',
//     country: 'India',
//     bio: 'Always looking for a new view.',
//     profileImage: '',
//     acceptedTerms: false,
//     trips: ['Road trips'] as string[], interests: ['Photography'] as string[],
//   });

//   const handleGuest = () => { navigation.getParent()?.navigate('AppNavigator') };
  
//   const updateFormData = (key: string, value: any) => { setFormData(prev => ({ ...prev, [key]: value })) };

//   const handleStep1Submit = () => {
//     const step1Errors = validateStep1(formData);
//     if (Object.keys(step1Errors).length > 0) {
//       setErrors(step1Errors);
//       return;
//     }

//     if (!formData.acceptedTerms) {
//       Alert.alert('Terms & Conditions', 'Please accept the Terms & Conditions to continue.');
//       return;
//     }

//     setErrors({});
//     signupStep1(formData);
//     // dispatch(signupStep1(formData));
//   };

//   const handleSkipStep = () => {
//     setErrors({});
//     signupStep1(formData);
//     // dispatch(signupStep1(formData));
//     // Alert.alert('Account created', 'Welcome to your dashboard.');
//     navigation.getParent()?.reset({
//       index: 0,
//       routes: [{
//         name: 'AppNavigator',
//         state: {
//           routes:
//             [{
//               name: 'BottomTabNavigator',
//               state: { routes: [{ name: 'Home' }] },
//             }]
//         },
//       }],
//     });
//   };


//   const handleAuthSubmit = () => {
//     if (activeTab === 'SignIn') {
//       const signInErrors = validateSignIn(formData);
//       if (Object.keys(signInErrors).length > 0) {
//         setErrors(signInErrors);
//         return;
//       }

//       signInUser({ email: formData.email });
//       // dispatch(signInUser({ email: formData.email }));
//       Alert.alert('Sign In Success!', `Logged in as: ${formData.email}`);
//       navigation.getParent()?.reset({
//         index: 0,
//         routes: [{
//           name: 'AppNavigator',
//           state: {
//             routes:
//               [{
//                 name: 'BottomTabNavigator',
//                 state: { routes: [{ name: 'Home' }] },
//               }]
//           },
//         }],
//       });
//       // navigation.replace('AppNavigator');
//     } else {
//       const step4Errors = validateStep4(formData);
//       if (Object.keys(step4Errors).length > 0) {
//         setErrors(step4Errors);
//         return;
//       }

//       completeProfile(formData);
//       // dispatch(completeProfile(formData));
//       Alert.alert('Sign Up Complete!', 'Your account has been created.');
//       // navigation.replace('Home');
//     }
//   };


//   const handleNext = () => {
//     let currentStepErrors: AuthErrors = {};
//     if (step === 1) {
//       currentStepErrors = validateStep1(formData);
//       if (Object.keys(currentStepErrors).length > 0) {
//         setErrors(currentStepErrors);
//         return;
//       }

//       if (!formData.acceptedTerms) {
//         Alert.alert('Terms & Conditions', 'Please accept the Terms & Conditions to continue.');
//         return;
//       }
//       signupStep1(formData);
//       // dispatch(signupStep1(formData));
//     }

//     setErrors({});
//     if (step < 4) {
//       setStep(step + 1);
//     }
//   };

//   const handleBack = () => {
//     setErrors({});
//     if (step > 1) setStep(step - 1);
//     else navigation.goBack();
//   };


//   const renderStep = () => {
//     if (activeTab === 'SignIn') {
//       return <SignIn data={formData} updateData={updateFormData} onBack={handleBack} onSubmit={handleAuthSubmit} onContinueAsGuest={handleGuest} errors={errors} />;
//     }

//     switch (step) {
//       case 1: return <Step1 data={formData} updateData={updateFormData} onNext={handleNext} onSkip={handleStep1Submit} onContinueAsGuest={handleGuest} errors={errors} />;
//       case 2: return <Step2 data={formData} updateData={updateFormData} onNext={handleNext} onSkip={handleSkipStep} onBack={handleBack} onContinueAsGuest={handleGuest} errors={errors} />;
//       case 3: return <Step3 data={formData} updateData={updateFormData} onNext={handleNext} onSkip={handleSkipStep} onBack={handleBack} onContinueAsGuest={handleGuest} errors={errors} />;
//       case 4: return <Step4 data={formData} updateData={updateFormData} onBack={handleBack} onSubmit={handleAuthSubmit} errors={errors} navigation={navigation} />;
//       default: return <Step1 data={formData} updateData={updateFormData} onNext={handleNext} onSkip={handleStep1Submit} onContinueAsGuest={handleGuest} errors={errors} />;
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <Header />
//       <ScrollView keyboardShouldPersistTaps="handled">
//         <View style={styles.topBarAlignmentContainer}>
//           <BackButton onPress={handleBack} />
//           <View style={styles.tabBarContainer}>
//             <TouchableOpacity
//               style={[styles.tabButton, activeTab === 'SignUp' && styles.activeTabButton]}
//               onPress={() => { setActiveTab('SignUp'); setStep(1); setErrors({}); }}
//             >
//               <Text style={[styles.tabButtonText, activeTab === 'SignUp' && styles.activeTabButtonText]}>Sign up</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[styles.tabButton, activeTab === 'SignIn' && styles.activeTabButton]}
//               onPress={() => { setActiveTab('SignIn'); setErrors({}); }}
//             >
//               <Text style={[styles.tabButtonText, activeTab === 'SignIn' && styles.activeTabButtonText]}>Sign in</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View>{renderStep()}</View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default AuthScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f7f6f2'
//   },

//   topBarAlignmentContainer: {
//     padding: 16,
//   },

//   tabBarContainer: {
//     flexDirection: 'row',
//     borderRadius: 16,
//     padding: 4,
//     width: '100%',
//     marginTop: 20
//   },

//   tabButton: {
//     flex: 1,
//     height: 44,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 12
//   },

//   activeTabButton: {
//     backgroundColor: '#263A35'
//   },

//   tabButtonText: {
//     color: '#7e7d78',
//     fontWeight: '600',
//     fontSize: 15
//   },

//   activeTabButtonText: {
//     color: '#fff'
//   },
// });
