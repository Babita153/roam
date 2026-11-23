import { useState, useEffect, useMemo } from 'react';
import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { LIMIT } from '@/constants/api';
import { useProductContext } from '@/context/ProductContext';
import { fetchProductsApi,fetchProductCategoriesApi,searchProductsApi} from '@/services/productService';
import { Product } from '@/types/product';

type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export const useProduct = () => {
  const {selectedCategory, setSelectedCategory, searchText, setSearchText} = useProductContext();

  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchText.trim()), 400);
    return () => clearTimeout(timer);
  }, [searchText]);


  const { data: categories = ['all'] } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchProductCategoriesApi,

    staleTime: 60 * 60 * 1000,

    select: (data) => ['all', ...new Set(data.filter((c) => c !== 'all'))],         //like filter or translator of your api
  });


  const {data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error, refetch, isRefetching} = useInfiniteQuery<ProductsResponse>({
    queryKey: ['products', selectedCategory, debouncedSearch],      // unique name tag used to save your data in memory
    initialPageParam: 0,      //starting point

    staleTime: 5 * 60 * 1000,
    
    queryFn: async({pageParam}) => {                   //actual function that calls your API and returns the data
      const skip = pageParam as number;
      if(debouncedSearch) {
        const results = await searchProductsApi(debouncedSearch, skip);
        const filtered = selectedCategory === 'all' ? results : results.filter((item) => item.category.toLowerCase() === selectedCategory.toLowerCase());
        return {
          products: filtered, 
          total: results.length < LIMIT ? skip + filtered.length : skip + LIMIT + 1,
          skip,
          limit: LIMIT,
        };
      }
      return fetchProductsApi(selectedCategory, skip, LIMIT);
    },

    getNextPageParam: (lastPage, allPages) => {                 //function that looks at the page you just received and calculates the number for the next page
      if(!lastPage.products.length) return undefined;
      const loadedCount = allPages.reduce((sum, page) => sum + page.products.length, 0);
      return loadedCount < lastPage.total ? loadedCount : undefined;
    },
  });


  const products = useMemo(() => {
    const allItems = data?.pages.flatMap((page) => page.products) ?? [];
    return Array.from(new Map(allItems.map((item) => [item.id, item])).values());
  }, [data]);


  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return {
    products,
    allProducts: products,
    categories,
    selectedCategory,setSelectedCategory,
    searchText, setSearchText,
    totalProducts: data?.pages[0]?.total ?? 0,
    isLoading,
    isLoadingMore: isFetchingNextPage,
    hasMore: !!hasNextPage,
    isError, error,
    isRefetching, refetch,
    handleLoadMore,
  };
};






// import {useInfiniteQuery,useQuery} from '@tanstack/react-query';
// import { useEffect, useMemo, useState } from 'react';

// import { LIMIT } from '@/constants/api';
// import { useProductContext } from '@/context/ProductContext';
// import {fetchProductsApi,fetchProductCategoriesApi,searchProductsApi} from '@/services/productService';
// import { Product } from '@/types/product';

// export const useProduct = () => {
//   const {
//     products,
//     setProducts,
//     selectedCategory,
//     setSelectedCategory,
//     searchText,
//     setSearchText,
//     currentPage,
//     setCurrentPage,
//     setTotalProducts,
//   } = useProductContext();

//   const [isSearching, setIsSearching] = useState(false);

//   //  Fetch all categories independently
//   const {data: categoriesData = []} = useQuery({
//     queryKey: ['productCategories'],
//     queryFn: fetchProductCategoriesApi,
//     staleTime: Infinity,
//   });

//   const categories = useMemo(() => ['all',...categoriesData.filter((category) => category !== 'all')], [categoriesData]);

//   // Fetch products using React Query Infinite Query
//   const {data,fetchNextPage,hasNextPage,isFetchingNextPage,isLoading,isError,error,refetch,isRefetching} = useInfiniteQuery({
//     queryKey: ['productsList',selectedCategory,searchText.trim()],
//     initialPageParam: 0,
//     queryFn: async ({ pageParam }) => {
//       const query = searchText.trim();

//       // Search products
//       if (query) {
//         const results = await searchProductsApi(query);
//         const filtered = selectedCategory === 'all' ? results : results.filter((item) => item.category.toLowerCase() === selectedCategory.toLowerCase());
//         return {
//           products: filtered.slice(pageParam,pageParam + LIMIT),
//           total: filtered.length,
//           skip: pageParam,
//           limit: LIMIT,
//         };
//       }
//       return await fetchProductsApi(selectedCategory,pageParam);
//     },

//     getNextPageParam: (lastPage) => {
//       const nextSkip = lastPage.skip + lastPage.products.length;
//       return nextSkip < lastPage.total ? nextSkip : undefined;
//     },

//   });

//   // 3. Combine all fetched pages
//   const allProducts = useMemo(() => {
//     return data?.pages.flatMap((page) => page.products) ?? [];
//   }, [data]);

//   // 4. Store fetched products in Context
//   useEffect(() => {
//     setProducts(allProducts);
//     const total = data?.pages[0]?.total ?? 0;
//     setTotalProducts(total);
//   }, [allProducts, data, setProducts, setTotalProducts]);

//   // 5. Reset page when category or search changes
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [selectedCategory, searchText, setCurrentPage]);

//   // 6. Load next products
//   const handleLoadMore = async () => {
//     if (!hasNextPage || isFetchingNextPage || isLoading) {return;}
//     await fetchNextPage();
//     setCurrentPage(currentPage + 1);
//   };

//   useEffect(() => {
//     setIsSearching(!!searchText.trim());
//   }, [searchText]);

//   const handleRefresh = () => {
//     setCurrentPage(1);
//     refetch();
//   };

//   return {
//     products: allProducts,
//     allProducts,
//     categories,
//     selectedCategory,setSelectedCategory,
//     searchText,
//     setSearchText,
//     currentPage,
//     totalProducts: data?.pages[0]?.total ?? 0,
//     isLoading: isLoading || isSearching,
//     isLoadingMore: isFetchingNextPage,
//     hasMore: !!hasNextPage,
//     isError,
//     error,
//     isRefetching,
//     refetch: handleRefresh,
//     handleLoadMore,
//   };
// };



// // import { LIMIT } from '@/constants/api';
// // import { useProductContext } from '@/context/ProductContext';
// // import { fetchProductsApi, searchProductsApi } from '@/services/productService';
// // import { Product } from '@/types/product';
// // import { useQuery } from '@tanstack/react-query';
// // import { useEffect, useMemo, useState } from 'react';

// // export const useProduct = () => {
// //   const {
// //     products,setProducts,
// //     selectedCategory,setSelectedCategory,
// //     searchText,setSearchText,
// //     currentPage,setCurrentPage,
// //     setTotalProducts,
// //   } = useProductContext();

// //   const [isLoadingMore, setIsLoadingMore] = useState(false);


// //   const { data: categoryData, isLoading, isError, error, refetch, isRefetching } = useQuery<Product[]>({
// //     queryKey: ['productsList', selectedCategory],
// //     queryFn: async () => {
// //       const response = await fetchProductsApi(selectedCategory);
// //       // console.log(response?.products)
// //       return Array.isArray(response) ? response : response?.products ?? [];
// //     },
// //   });


// //   useEffect(() => {
// //     const query = searchText.trim();

// //     if (!query) {
// //       const list = categoryData ?? [];
// //       setProducts(list);
// //       setTotalProducts(list.length);
// //       return;
// //     }

// //     const timer = setTimeout(async () => {
// //       const results = await searchProductsApi(query);
// //       const filtered = selectedCategory === 'all'? results: results.filter((item) => item.category.toLowerCase() === selectedCategory.toLowerCase());
// //       setProducts(filtered);
// //       setTotalProducts(filtered.length);
// //       setCurrentPage(1);
// //     }, 400);

// //     return () => clearTimeout(timer);
// //   }, [searchText, selectedCategory, categoryData]);


// //   useEffect(() => {
// //     setCurrentPage(1);
// //   }, [selectedCategory]);

// //   const allProducts = Array.isArray(products) ? products : [];
// //   const totalPages = Math.max(1, Math.ceil(allProducts.length / LIMIT));

// //   const paginatedProducts = useMemo(() => {
// //     const start = (currentPage - 1) * LIMIT;
// //     return allProducts.slice(start, start + LIMIT);
// //   }, [allProducts, currentPage]);

// //   // const handlePageChange = (page: number) => {
// //   //   if (isLoading || page < 1 || page > totalPages) return;
// //   //   setCurrentPage(page);
// //   // };

// //   const handleLoadMore = async() => {
// //     if (isLoading || isLoadingMore || currentPage >= totalPages) return;
// //     setIsLoadingMore(true);
// //     // const nextPage = currentPage + 1;
// //     // const data = await fetchProductsApi((nextPage - 1) * LIMIT,selectedCategory,);
// //     // setCurrentPage(nextPage);
// //     // setTotalProducts(data.total);
// //     // // setIsLoadingMore(false);
// //   };

// //   return {
// //     products: paginatedProducts,
// //     allProducts,
// //     selectedCategory,setSelectedCategory,
// //     searchText,setSearchText,
// //     currentPage,
// //     totalPages,
// //     totalProducts: allProducts.length,
// //     isLoading,isLoadingMore,
// //     isError,error,
// //     isRefetching,
// //     refetch,
// //     handleLoadMore,
// //     // handlePageChange,
// //   };
// // };






// // import { useState, useEffect, useMemo } from 'react';
// // import { useQuery } from '@tanstack/react-query';
// // import { fetchProductsApi } from '@/services/productService';
// // import { Product } from '@/types/product';
// // import { LIMIT } from '@/constants/api';
// // import { useProductContext } from '@/context/ProductContext';

// // export const useProduct = () => {
// //   const {
// //     products,setProducts,
// //     selectedCategory,setSelectedCategory,
// //     searchText, setSearchText,
// //     currentPage,setCurrentPage,
// //   } = useProductContext();

// //   const [isLoadingMore, setIsLoadingMore] = useState(false);

// //   const [debouncedSearchText, setDebouncedSearchText] = useState<string>(searchText);
// //  //debounce
// //   useEffect(() => {
// //     const timer = setTimeout(() => {setDebouncedSearchText(searchText)},500);
// //     return () => clearTimeout(timer);
// //   }, [searchText]);
  

// //  //Fetch Products via React Query
// //   const { isLoading, isError, error, refetch, isRefetching } = useQuery<Product[]>({
// //     queryKey: ['productsList', 'all'],
// //     queryFn: async () => {
// //       const response = await fetchProductsApi('all');
// //       const list = Array.isArray(response) ? response : response?.products ?? [];
// //       setProducts(list);
// //       return list;
// //       // return[];
// //     },
// //   });


// //   const allProducts = Array.isArray(products) ? products : [];

// //   const filteredProducts = useMemo(() => {
// //     // const query = searchText.trim().toLowerCase();
// //     const query = debouncedSearchText.trim().toLowerCase();

// //     return allProducts.filter((item) => {
// //       const inCategory = selectedCategory === 'all' || item.category === selectedCategory;
// //       const inSearch = !query || item.title.toLowerCase().includes(query);
// //       return inCategory && inSearch;
// //     });
// //   }, [allProducts, selectedCategory, debouncedSearchText]);



// //   const totalPages = Math.max(1, Math.ceil(filteredProducts.length / LIMIT));

// //   const paginatedProducts = useMemo(() => {
// //     const start = (currentPage - 1) * LIMIT;
// //     return filteredProducts.slice(start, start + LIMIT);
// //   }, [filteredProducts, currentPage]);



// //   useEffect(() => {
// //     setCurrentPage(1);
// //   }, [selectedCategory, debouncedSearchText, setCurrentPage]);
// //   // useEffect(() => {
// //   //   setCurrentPage(1);
// //   // }, [selectedCategory, searchText, setCurrentPage]);



// //   const handlePageChange = (page: number) => {
// //     if (isLoading || page < 1 || page > totalPages) return;
// //     setCurrentPage(page);
// //   };

// //   //Prevent duplicate pagination calls
// //   const handleLoadMore = () => {
// //     if (isLoading || isLoadingMore || currentPage >= totalPages) return;
// //     setIsLoadingMore(true);
// //     setCurrentPage(currentPage + 1);
// //     setIsLoadingMore(false);
// //   };

// //   return {
// //     products: paginatedProducts,
// //     allProducts,
// //     selectedCategory,setSelectedCategory,
// //     searchText,setSearchText,
// //     currentPage,
// //     totalPages,
// //     totalProducts: filteredProducts.length,
// //     isLoading,
// //     isLoadingMore,
// //     isError, error,
// //     isRefetching,refetch,
// //     handleLoadMore,
// //     handlePageChange,
// //   };
// // };






// // // export const useProduct = (category: string = "all") => {
// // //   const { data, isLoading, isError, error, refetch, isRefetching } = useQuery<Product[]>({      //(For Reading / Fetching Data — GET)
// // //     queryKey: ['productsList', category],             // Unique cache key
// // //     queryFn: () => fetchProductsApi(category),        // Async function that returns data (e.g., axios/fetch)
// // //   });

// // //   return {
// // //     products: data || [],
// // //     isLoading, isError, error, refetch, isRefetching
// // //   };




// //   // staleTime: 1000 * 60 * 5,      // Stay fresh for 5 minutes before refetching
// //   // enabled: true,                 // Set to false to pause automatic fetching

// //   // //First Render: "The Request" (Loading State)
// //   // //Second Render: "The Delivery" (Success State)
// //   // console.log(`[Query Key: ${category}]`);
// //   // console.log(` Loader Status (isLoading): ${isLoading}`);
// //   // console.log(` Pull-Refresh Status (isRefetching): ${isRefetching}`);
// //   // console.log(` Data payload received: ${data ? `${data.length} items` : 'No data yet'}`);

// //   // if (isError) {
// //   //   console.log(` API Error Intercepted: ${error?.message}`);
// //   // }

// //   // const [products, setProducts] = useState<Product[]>([]);

// //   // useEffect(() => {
// //   //   const getProducts = async () => {
// //   //     try {
// //   //       const data = await fetchProductsApi(category);
// //   //       setProducts(data); 
// //   //     } catch (error) {
// //   //       console.error(error);
// //   //     } 
// //   //   };
// //   //   getProducts();
// //   // }, [category]);

// //   // return { products, }; 
