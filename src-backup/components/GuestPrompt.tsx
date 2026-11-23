
import { Modal, StyleSheet, Text, View, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { CustomButton } from './CustomButton';

export type GuestVariant = 'cart' | 'productCard' | 'wishlist' | 'journey' | 'gallery';

type Props = {
  visible: boolean;
  variant: GuestVariant;
  onClose: () => void;
};

const CONTENT: Record<GuestVariant, { title: string; message: string }> = {
  cart: {
    title: "Your cart needs an account",
    message: "Sign in to add travel essentials and check out when you're ready."
  },

  productCard: {
    title: "Add to cart",
    message: "Sign in to build a cart of travel essentials and check out securely."
  },

  wishlist: {
    title: "Save to your wishlist",
    message: "Create an account to keep essentials you love and come back to them later."
  },

  journey: {
    title: "Create a journey",
    message: "Sign in or create an account to save destinations, notes and moments to your travel journal."
  },

  gallery: {
    title: "Take a photo",
    message: "Sign in or create an account to save photos to your travel journal."
  }

};


export const GuestPrompt = ({ visible, variant, onClose }: Props) => {
  const navigation = useNavigation<any>();

  const activeContent = CONTENT[variant];

  const openAuth = (mode: 'SignUp' | 'SignIn') => {
    let parent = navigation;
    while (parent?.getParent()) {parent = parent.getParent()}
    parent.navigate('AuthNavigator', {screen: 'AuthScreen', params: { screenMode: mode }});
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >

      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modal} onPress={(e) => e.stopPropagation()}>
          <View style={styles.dragIndicator} />

          <Text style={styles.title}>{activeContent.title}</Text>
          <Text style={styles.message}>{activeContent.message}</Text>

          <CustomButton title="Create your account" onPress={() => openAuth('SignUp')} />
          <CustomButton title="Sign in" variant="tertiary" onPress={() => openAuth('SignIn')} />
          <CustomButton title="Keep browsing" variant="secondary" onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modal: {
    backgroundColor: '#F7F6F2',
    padding: 24,
    paddingTop: 30,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },

  dragIndicator: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#CCC',
    alignSelf: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#263A35',
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 22,
    color: '#666',
  },
});
