import { StyleSheet, Text, View } from 'react-native';

import { CategoryList, CustomButton, CustomInput } from '@/components';
import { interests, trips } from '@/constants/categories';
import { useList } from '@/hooks';
import { inputText } from '@/utils/textUtils';

export const Step3 = ({ data, updateData, onNext, onSkip }: any) => {

  const { handleToggle } = useList(data, updateData);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.heading}>Your kind of adventure</Text>
        <Text style={styles.subheading}>
          Step 3 of 4. You can change your details later.
        </Text>
      </View>

      <CategoryList
        label="Travel styles"
        dataList={trips}
        selectedItems={data.trips || []}
        onToggle={(item) => handleToggle('trips', item)}
      />

      <CategoryList
        label="Pick your interests"
        dataList={interests}
        selectedItems={data.interests || []}
        onToggle={(item) => handleToggle('interests', item)}
      />

      <CustomInput
        label="A short bio (optional)"
        placeholder="Bio"
        value={data.bio}
        onChangeText={(val) => updateData('bio', inputText(val))}
        multiline={true}
        numberOfLines={6}
      />

      <View style={{ marginBottom: 60 }}>
        <CustomButton title="Continue" onPress={onNext} />
        <CustomButton title='Skip preferences for now' variant="secondary" onPress={onSkip}/>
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
    marginBottom: 20,
    lineHeight: 20,
    fontFamily: 'System',
    fontWeight: 'normal',
  },
});