import { useState } from 'react';
import { FlatList, StyleSheet, View, Text, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, ProductCard, SectionHeader } from '@/components';
import { useCart, useProduct, useWishlist } from '@/hooks';
import { EssentialsProps, Product } from '@/types/product';
import { EssentialsHeader, SearchBar, Pagination } from './components';
import { GuestPrompt, GuestVariant } from '@/components/GuestPrompt';

const Essentials = ({ navigation }: EssentialsProps) => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [ promptVariant, setPromptVariant ] = useState<false | GuestVariant>(false);

  const {
    products, 
    // allProducts,
    categories,
    selectedCategory, setSelectedCategory,
    // currentPage,
    // totalPages,
    totalProducts,
    isLoadingMore,hasMore,
    isLoading, isError, error, refetch, isRefetching,
    handleLoadMore,
    // handlePageChange,
  } = useProduct();


  // const generatedCategories: string[] = ['all', ...Array.from(new Set(allProducts.map((item: Product) => item.category)))];     //automatic filter approach
  // const displayedProducts = products;

  // const { products = [] } = useProduct('all');   //  Fetch ALL products initially so we can scan them automatically

  if (isLoading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#1c1917" />
        <Text style={styles.stateText}>Loading travel essentials...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={[styles.stateText, styles.errorText]}>
          Error: {error instanceof Error ? error.message : 'Unable to load essentials.'}
        </Text>
      </SafeAreaView>
    );
  };

  const header = (        //  React knows it is the same search bar ()         
  // React assumes a new function means a different component. React thinks it is a brand-new search bar ()=>{}     
    <View>
      <EssentialsHeader
        // categories={generatedCategories}
        categories = {categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        totalItems={totalProducts}
        wishlistItems={wishlistCount || 0}
        cartItems={cartCount || 0}
        onPrompt={setPromptVariant}
      />
      <SearchBar />
    </View>
  );

  // const footer = totalPages > 1 ? (
  //   <View>
  //     <Pagination
  //       currentPage={currentPage}
  //       totalPages={totalPages}
  //       loading={isLoadingMore}
  //       onLoadMore={handleLoadMore}
  //       // onPageChange={handlePageChange}
  //     />

  //     <Text style={{ textAlign: 'center', color: '#666' }}>
  //       Showing {displayedProducts.length} of {totalProducts} products
  //     </Text>
  //   </View>
  // ) : undefined;


   const footer = (
    <View style={styles.footer}>

      <Pagination
        loading={isLoadingMore}
        hasMore={hasMore}
        onLoadMore={handleLoadMore}
      />

      <Text style={{ textAlign: 'center', color: '#666' }}>
        Showing {products.length} of {totalProducts} products
      </Text>

      {!hasMore && products.length > 0 && (
        <Text style={{textAlign: 'center', color: '#666' }}>
          You've reached the end!
        </Text>
      )}

    </View>
  );


  const emptyProduct = () => {
    return (
      <View style={{ padding: 18 }}>
        <Card
          title=" No products found"
          subtitle="No items available right now."
        />
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <SectionHeader overline="YOUR SPACE" title="Travel Essentials" subtitle="Useful companions for whenever you're headed" />

      <FlatList
        // data={displayedProducts}
        data = {products}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        renderItem={({ item }) => (<ProductCard product={item} navigation={navigation} variant="essentials" />)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onRefresh={refetch}            // Manually re-triggers the useQuery fetch function
        refreshing={isRefetching}
        ListFooterComponent={footer} 
        ListEmptyComponent={emptyProduct}
        keyboardDismissMode='none'
        keyboardShouldPersistTaps='handled'
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.8}
      />

      <GuestPrompt
        visible={promptVariant !== false}
        variant={promptVariant || 'cart'}
        onClose={() => setPromptVariant(false)}
      />
    </KeyboardAvoidingView>
  )
}

export default Essentials

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f6f2',
  },

  row: {
    justifyContent: 'space-between',
    padding: 14,
  },

  listContent: {
    paddingBottom: 24
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7f6f2',
    padding: 20,
  },

  stateText: {
    marginTop: 14,
    fontSize: 16,
    fontFamily: 'System',
    color: '#78716c',
  },

  errorText: {
    color: '#b91c1c',
    fontWeight: '600',
    textAlign: 'center',
  },

  footer:{
    alignItems:"center",
    paddingBottom: 20,
  }
})