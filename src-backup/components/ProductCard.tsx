import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useState } from 'react'

import { useUserContext } from '@/context/UserContext';
import { useCart, } from '@/hooks'
import { GuestPrompt } from './index'
import { Product } from '@/types/product'
import { CustomButton } from './index'

type ProductCardProps = {
  product: Product;
  navigation: any;
  variant?: 'home' | 'essentials';
}

export const ProductCard = ({ product, variant = 'essentials', navigation }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { isLoggedIn } = useUserContext();

  // const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);
  const [showGuestPopup, setShowGuestPopup] = useState(false);
  if (!product) return null;

  const showCategory = variant === 'essentials';
  const showCartButton = variant === 'essentials';

  const handleAddCart = () => {
    if (!isLoggedIn) {
      setShowGuestPopup(true);
      return;
    }
    addToCart(product);
    navigation.navigate("AddCart");
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ProductDetails', { product })}
      activeOpacity={0.4}
    >
      <View style={{ padding: 12 }}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} />
      </View>

      <View style={styles.inner}>
        <View style={styles.top}>
          {showCategory && product.category && (<Text style={styles.category}>{product.category}</Text>)}
          <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        </View>

        <View style={{gap:6}}>
          <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>

          {showCartButton && CustomButton && (
            <CustomButton title='Add to Cart' variant="primary" onPress={handleAddCart} />
          )}
        </View>
      </View>

      <GuestPrompt visible={showGuestPopup} variant='productCard' onClose={() => setShowGuestPopup(false)} />
    </TouchableOpacity >

  )
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    borderRadius: 24,
    backgroundColor: "white",
    overflow: "hidden",
  },

  image: {
    height: 160,
    width: "100%",
    resizeMode: "contain",
  },

  inner: {
    padding: 10,
    flex: 1,
  },

  top: {
    marginBottom: 8,
  },

  category: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'System',
    fontWeight: 'normal',
  },

  title: {
    fontSize: 18,
    fontFamily: 'System',
    fontWeight: 'bold',
  },

  price: {
    fontSize: 20,
    lineHeight: 26,
    fontFamily: 'System',
    fontWeight: 'bold',
  },
})
