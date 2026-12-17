
import { Alert, StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '@/components';
import { useUserContext } from '@/context/UserContext';

export const Step4 = ({ data, navigation }: any) => {
  const { completeProfile } = useUserContext();

  
const handleProfile = async (skipPreferences = false) => {
  try {
    if (!data.acceptedTerms) {
      Alert.alert('Please accept Terms & Conditions');
      return;
    }

    await completeProfile({
      ...data, // Keep password for Firebase signup
      trips: skipPreferences ? [] : data.trips,
      interests: skipPreferences ? [] : data.interests,
    });

    Alert.alert('Success', 'Your account has been created!');
  } catch (error: any) {
    console.log('FIREBASE SIGNUP ERROR:', error);

    Alert.alert(
      'Signup Failed',
      error.message || 'Please try again.'
    );
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Review your profile</Text>

      <Text style={styles.subheading}>
        Step 4 of 4. You can change your details later.
      </Text>

      <View style={styles.card}>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.text}>{data.email}</Text>
        <Text style={styles.text}>{data.country}</Text>
        <Text style={styles.subheading}>{data.bio}</Text>

        <View>
          <Text style={styles.headingText}>TRAVEL STYLES</Text>
          <View style={styles.tagWrapper}>
            {data.trips?.length > 0 ? (
              data.trips.map((trip: string) => (
                <View key={trip} style={styles.tag}>
                  <Text style={styles.tagText}>{trip}</Text>
                </View>
              ))
            ) : (
              <Text>None Selected</Text>
            )}
          </View>
        </View>

        <View>
          <Text style={styles.headingText}>INTERESTS</Text>
          <View style={styles.tagWrapper}>
            {data.interests?.length > 0 ? (
              data.interests.map((interest: string) => (
                <View key={interest} style={styles.tag}>
                  <Text style={styles.tagText}>{interest}</Text>
                </View>
              ))
            ) : (
              <Text>None Selected</Text>
            )}
          </View>
        </View>
      </View>

      <View style={{ marginBottom: 60 }}>
        <CustomButton
          title="Edit personal details"
          variant="secondary"
          onPress={() => navigation.goBack()}
        />

        <CustomButton
          title="Complete Profile"
          onPress={() => handleProfile(false)}
        />

        <CustomButton
          title="Skip preferences for now"
          variant="secondary"
          onPress={() => handleProfile(true)}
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
    fontFamily: 'System',
    fontWeight: 'bold',
  },
  subheading: {
    fontSize: 14,
    marginTop: 10,
    color: 'black',
    lineHeight: 20,
    fontFamily: 'System',
    fontWeight: 'normal',
  },
  card: {
    borderRadius: 20,
    backgroundColor: 'white',
    padding: 20,
    marginTop: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: '500',
    color: 'black',
    marginBottom: 2,
  },
  text: {
    fontSize: 14,
    color: 'black',
    marginBottom: 2,
  },
  tagWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  headingText: {
    lineHeight: 20,
    fontFamily: 'System',
    fontSize: 14,
    color: '#050505c2',
    letterSpacing: 0.4,
  },
  tag: {
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginBottom: 6,
    marginRight: 6,
    backgroundColor: '#FFFFFF',
    borderColor: '#E0E0E0',
  },
  tagText: {
    color: '#424242',
  },
});




// import { Alert, StyleSheet, Text, View } from 'react-native';

// import { CustomButton } from '@/components';
// import { useUserContext } from '@/context/UserContext';
// // import { completeProfile } from '@/screens/redux/userSlice';
// // import { useDispatch } from 'react-redux';

// export const Step4 = ({ data, navigation }: any) => {
//   const { completeProfile } = useUserContext();
//   // const dispatch = useDispatch();

//   const handleProfile = () => {
//     // console.log('FINAL FORM DATA:', data);
//     const { password, ...profilePayload } = data;
//     completeProfile(profilePayload);
//     // dispatch(completeProfile(profilePayload));
//     navigation.navigate('AppNavigator');
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Review your profile</Text>

//       <Text style={styles.subheading}>Step 4 of 4. You can change your details later.</Text>

//       <View style={styles.card}>
//         <Text style={styles.name}>{data.name}</Text>
//         <Text style={styles.text}>{data.email}</Text>
//         <Text style={styles.text}>{data.country}</Text>
//         <Text style={styles.subheading}>{data.bio}</Text>

//         <View>
//           <Text style={styles.headingText}>TRAVEL STYLES</Text>

//           <View style={styles.tagWrapper}>
//             {data.trips.length > 0 ? (
//               data.trips.map((trip: string) => (
//                 <View key={trip} style={styles.tag}>
//                   <Text style={styles.tagText}>{trip}</Text>
//                 </View>
//               ))
//             ) : (
//               <Text>None Selected</Text>
//             )}
//           </View>
//         </View>

//         <View>
//           <Text style={styles.headingText}>INTERESTS</Text>

//           <View style={styles.tagWrapper}>
//             {data.interests.length > 0 ? (
//               data.interests.map((interest: string) => (
//                 <View key={interest} style={styles.tag}>
//                   <Text style={styles.tagText}>{interest}</Text>
//                 </View>
//               ))
//             ) : (
//               <Text>None Selected</Text>
//             )}
//           </View>
//         </View>
//       </View>


//       <View style={{ marginBottom: 60 }}>
//         <CustomButton
//           title="Edit personal details"
//           variant="secondary"
//           onPress={() => navigation.goBack()}
//         />

//         <CustomButton
//           title="Complete Profile"
//           onPress={handleProfile}
//         />

//         <CustomButton
//           title="Skip preferences for now"
//           variant="secondary"
//           onPress={() => {
//             if (!data.acceptedTerms) {
//               Alert.alert('Please accept Terms & Conditions');
//               return;
//             }

//             const { password, ...profilePayload } = data;
//             completeProfile({ ...profilePayload, trips: [], interests: [] });
//             // dispatch(completeProfile({ ...profilePayload, trips: [], interests: [] }));
//             navigation.navigate('AppNavigator');
//           }}
//         />
//       </View>
//     </View>
//   );
// };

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
//     marginTop: 10,
//     color: "black",
//     lineHeight: 20,
//     fontFamily: 'System',
//     fontWeight: 'normal',
//   },

//   card: {
//     borderRadius: 20,
//     backgroundColor: "white",
//     padding: 20,
//     marginTop: 20,
//   },

//   name: {
//     fontSize: 20,
//     fontWeight: 500,
//     color: "black",
//     marginBottom: 2,
//   },

//   text: {
//     fontSize: 14,
//     color: "black",
//     marginBottom: 2,
//   },

//   tagWrapper: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     marginTop: 4,
//   },

//   headingText: {
//     lineHeight: 20,
//     fontFamily: 'System',
//     fontSize: 14,
//     color: "#050505c2",
//     letterSpacing: 0.4,
//   },


//   tag: {
//     borderRadius: 20,
//     borderWidth: 1,
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//     marginBottom: 6,
//     marginRight: 6,
//     backgroundColor: '#FFFFFF',
//     borderColor: '#E0E0E0',
//   },

//   tagText: {
//     color: '#424242',
//   },

// })