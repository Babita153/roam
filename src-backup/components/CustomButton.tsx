import { useNetworkContext } from '@/context/NetworkContext';
import { ActivityIndicator, DimensionValue, StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'tertiary';
  width?: DimensionValue;
  flex?: number; 
}

export const CustomButton = ({ title, onPress, loading = false, variant = 'primary', width = "100%", flex }: Props) => {

  const {isConnected} = useNetworkContext();

  const buttonStyle =
    variant === 'secondary' ? styles.secondaryButton :
      variant === 'tertiary' ? styles.tertiaryButton :
        styles.primaryButton;

  const textStyle =
    variant === 'secondary' ? styles.secondaryText :
      variant === 'tertiary' ? styles.tertiaryText :
        styles.primaryText;

  const indicatorColor = variant === 'primary' ? "#263A35" : "#fff";

  return (
    <TouchableOpacity
      style={[buttonStyle, flex !== undefined ? { flex } : { width }, isConnected === false && {opacity: 0.6}]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={indicatorColor} />
      ) : (
        <Text style={textStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  primaryButton: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E2D2A',
    borderRadius: 14,
    marginBottom: 12,
  },
  
  primaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: '700',
  },

  secondaryButton: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  secondaryText: {
    color: '#1E2D2A',
    fontWeight: '700',
    fontSize: 16,
  },

  tertiaryButton: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#F2F1EC',
    marginBottom: 12,
  },

  tertiaryText: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 16,
  },
});
