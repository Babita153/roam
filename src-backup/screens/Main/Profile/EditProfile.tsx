import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { BackButton, CategoryList, CustomButton, CustomInput, SectionHeader } from '@/components';
import { interests, trips } from '@/constants/categories';
import { useList } from '@/hooks';
// import { completeProfile } from '@/screens/redux/userSlice';
import { inputText, removeAllSpaces } from '@/utils/textUtils';
import { EditPhoto } from './components';
import { useUserContext } from '@/context/UserContext';
import { useNetworkContext } from '@/context/NetworkContext';

const EditProfile = ({ navigation, errors }: any) => {
    const { profile, completeProfile } = useUserContext();
    const { isConnected } = useNetworkContext();
    // const dispatch = useAppDispatch();
    // const profile = useAppSelector((state: any) => state.user.profile);

    const [form, setForm] = useState({
        name: profile?.name || '',
        email: profile?.email || '',
        phone: profile?.phone || '',
        city: profile?.city || '',
        country: profile?.country || '',
        bio: profile?.bio || '',
        profileImage: profile?.profileImage || null,
        trips: profile?.trips || [],
        interests: profile?.interests || [],
    });


    const updateData = (categoryKey: string, value: any) => {
        setForm((prev) => ({
            ...prev,
            [categoryKey]: value
        }));
    };

    const { handleToggle } = useList(form, updateData);

    const handleSave = () => {
        if (!form.name || !form.email || !form.phone || !form.bio || !form.city || !form.country) {
            Alert.alert('Error', 'Please fill all required fields');
            return;
        }

        if(!isConnected){return;}

        const updatedUser = {
            ...profile,
            name: form.name,
            email: form.email,
            phone: form.phone,
            city: form.city,
            country: form.country,
            bio: form.bio,
            profileImage: form.profileImage,
            trips: form.trips,
            interests: form.interests,
        };

        completeProfile(updatedUser);
        // dispatch(completeProfile(updatedUser));

        Alert.alert('Success', 'Profile updated successfully');
        navigation.goBack();
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
            <SectionHeader overline="YOUR SPACE" title="Edit your profile" subtitle="Keep your travel profile up to date." />

            <ScrollView style={styles.inner}>
                {/* <BackButton onPress={() => navigation.navigate('BottomTabNavigator', { screen: 'Profile' })} /> */}
                <BackButton onPress={() => navigation.reset({
                    index: 0,
                    routes: [{
                        name: 'BottomTabNavigator',
                        params: { screen: 'Profile' },
                    }],
                })} />

                <EditPhoto
                    profileImage={form.profileImage}
                    onImageChange={(uri) => updateData('profileImage', uri)}
                />

                <CustomInput
                    label="Full name"
                    placeholder="Enter Name"
                    value={form.name}
                    onChangeText={(val: string) => updateData('name', inputText(val))}
                    error={errors?.name}
                />

                <CustomInput
                    label="Email address"
                    placeholder="Enter email"
                    keyboardType="email-address"
                    value={form.email}
                    onChangeText={(val: string) => updateData('email', removeAllSpaces(val))}
                    error={errors?.email}
                />

                <CustomInput
                    label="Phone number"
                    required
                    placeholder="Enter phone number"
                    keyboardType='phone-pad'
                    value={form.phone}
                    onChangeText={(val: string) => updateData('phone', val)}
                    error={errors?.phone}
                />

                <CustomInput
                    label="Home city"
                    required
                    placeholder="Enter home city"
                    value={form.city}
                    onChangeText={(val: string) => updateData('city', inputText(val))}
                    error={errors?.city}
                />

                <CustomInput
                    label="Country"
                    required
                    placeholder="Enter country"
                    value={form.country}
                    onChangeText={(val: string) => updateData('country', inputText(val))}
                    error={errors?.country}
                />

                <CustomInput
                    label="About me"
                    placeholder="About me"
                    multiline={true}
                    numberOfLines={6}
                    value={form.bio}
                    onChangeText={(val) => updateData('bio', inputText(val))}
                    error={errors?.bio}
                />

                <CategoryList
                    label="Travel styles"
                    dataList={trips}
                    selectedItems={form.trips}
                    onToggle={(item) => handleToggle('trips', item)}
                />

                <CategoryList
                    label="Pick your interests"
                    dataList={interests}
                    selectedItems={form.interests}
                    onToggle={(item) => handleToggle('interests', item)}
                />
            </ScrollView>

            <View style={styles.button}>
                <CustomButton
                    title='Cancel'
                    variant='tertiary'
                    // width="48%"
                    flex={1}
                    onPress={() => navigation.navigate('BottomTabNavigator', { screen: "Profile" })} />

                <CustomButton
                    title='Save changes'
                    // width="48%"
                    flex={1}
                    onPress={handleSave}
                />
            </View>
        </KeyboardAvoidingView>
    );
};

export default EditProfile;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f6f2',
        // backgroundColor:"yellow",
    },
    inner: {
        padding: 20,
    },

    button: {
        // padding: 20, 
        paddingTop: 16,
        paddingHorizontal: 20,
        flexDirection: "row",
        gap: 8,
        marginBottom: 10,
    },
});
