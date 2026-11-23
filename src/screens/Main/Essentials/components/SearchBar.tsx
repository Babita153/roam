import React, { useEffect } from 'react';
import { Keyboard, StyleSheet, TextInput, View } from 'react-native';
import { useProductContext } from '@/context/ProductContext';

export const SearchBar = () => {
  const { searchText, setSearchText } = useProductContext();
  

  return (
    <View style={styles.container}>
      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search products..."
        placeholderTextColor="#999"
        style={styles.input}
        submitBehavior='blurAndSubmit'
        onSubmitEditing={() => Keyboard.dismiss()}
      />
    </View>
  );
};


// type SearchBarProps = {
//   value: string;
//   onChangeText: (text: string) => void;
// }

// export const SearchBar = ({value, onChangeText} : SearchBarProps) => {
//   return (
//     <View style={styles.container}>
//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder="Search products..."
//         placeholderTextColor="#999"
//         style={styles.input}
//       />
//     </View>
//   );
// };

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  input: {
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: 'grey',
  },
});