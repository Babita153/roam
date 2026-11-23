import React, { createContext, useContext, useState, ReactNode , useEffect} from 'react';
import { Product } from '@/types/product';
import { searchProductsApi } from '@/services/productService';

type ProductType = {
  products: Product[];
  setProducts: (products: Product[]) => void;
  // appendProducts: (newProducts: Product[]) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchText: string;
  setSearchText: (text: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalProducts: number;
  setTotalProducts: (total: number) => void;
}

const ProductContext = createContext<ProductType>({} as ProductType);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchText, setSearchText] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalProducts, setTotalProducts] = useState<number>(0);


  // const appendProducts = (newProducts: Product[]) => {
  //   setProducts((prev) => [...prev, ...newProducts]);
  // };

  return (
    <ProductContext.Provider
      value={{
        products, setProducts,
        selectedCategory, setSelectedCategory,
        searchText, setSearchText,
        currentPage, setCurrentPage,
        totalProducts, setTotalProducts,
      }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => useContext(ProductContext);
