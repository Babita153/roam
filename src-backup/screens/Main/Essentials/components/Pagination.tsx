import React from 'react';
import { ActivityIndicator, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  // currentPage: number;
  // totalPages: number;
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  // onPageChange: (page: number) => void;
};

export const Pagination = ({loading,hasMore, onLoadMore}: Props) => {

  // const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));    //Centering (currentPage - 2)    Stopping at the End (Math.min(..., totalPages - 4))     Stopping at the Beginning (Math.max(1, ...))
  // const pageCount = Math.min(5, totalPages);
  // const pages = Array.from({ length: pageCount }, (_, i) => startPage + i);

  // const isFirstPage = currentPage === 1;
  // const isLastPage = currentPage >= totalPages;

  if (!hasMore) return null; 

  return (
    <View style={styles.container}>
      {/* {!isLastPage && ( */}
        <TouchableOpacity style={styles.loadButton} onPress={onLoadMore} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#283D60" />
          ) : (
            <Text style={styles.loadText}>Load More Products</Text>
          )}
        </TouchableOpacity>
      {/* )} */}


      {/* <View style={styles.pages}>
        <TouchableOpacity style={styles.button} disabled={isFirstPage || loading} onPress={() => onPageChange(currentPage - 1)}>
          <Text style={styles.text}>‹</Text>
        </TouchableOpacity>

        {pages.map((page) => {
          const isActive = currentPage === page;
          return (
            <TouchableOpacity key={page} style={[styles.button, isActive && styles.active]} disabled={loading} onPress={() => onPageChange(page)}>
              <Text style={[styles.text, isActive && styles.activeText]}>{page}</Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity style={styles.button} disabled={isLastPage || loading} onPress={() => onPageChange(currentPage + 1)}>
          <Text style={styles.text}>›</Text>
        </TouchableOpacity>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // paddingVertical: 20,
    padding:20,
    gap: 20,
    alignItems: 'center',
  },
  loadButton: {
    width: '60%',
    padding: 10,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  loadText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pages: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  button: {
    minWidth: 37,
    height: 34,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  active: {
    backgroundColor: '#222',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  activeText: {
    color: '#fff',
  },
});
