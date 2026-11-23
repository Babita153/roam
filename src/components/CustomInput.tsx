import { Image, StyleSheet, Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';

type CustomInputProps = TextInputProps & {
  label: string;
  error?: string;
  required?: boolean;
  onToggleSecure?: () => void;
};

export const CustomInput = ({ label, error, secureTextEntry,required, onToggleSecure, ...props }: CustomInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}{required && <Text style={{color:"red"}}> *</Text>}</Text>

      <View style={[styles.inputContainer, error ? styles.errorBorder : styles.normalBorder]}>
        <TextInput
          {...props}
          secureTextEntry={secureTextEntry}
          placeholderTextColor="#888"
          style={[styles.input, props.multiline ? { minHeight: 120 } : { height: 58 }]}
        />

        {onToggleSecure && (
          <TouchableOpacity onPress={onToggleSecure}>
            <Image
              style={styles.icon}
              source={secureTextEntry
                ? require('../assets/hide.png')
                : require('../assets/view.png')
              }
            />
          </TouchableOpacity>
        )}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    color: '#222',
    marginBottom: 10,
    lineHeight: 20,
    fontFamily: 'System',
    fontWeight: 'bold',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },

  normalBorder: {
    borderColor: '#ccc',
  },

  errorBorder: {
    borderColor: 'red',
  },

  input: {
    flex: 1,
    minHeight: 58,
    paddingVertical: 10,
    color: '#222',
  },

  eyeText: {
    color: '#333',
    fontWeight: '600',
    paddingLeft: 8,
  },

  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },

  icon: {
    width: 25,
    height: 25,
  },
});
