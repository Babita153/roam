import { API_URL, LIMIT } from "@/constants/api";
import { Product } from "@/types/product";

export const fetchProductsApi = async (category: string = "all", skip: number = 0, limit: number = LIMIT) => {
  try {
    // let url = category === "all" ? `${API_URL}?limit=${LIMIT}&skip=${skip}` : `${API_URL}/category/${category}?limit=${LIMIT}&skip=${skip}`;
     const url = category === "all" ? `${API_URL}?limit=${LIMIT}&skip=${skip}` 
    : `${API_URL}/category/${encodeURIComponent(category)}?limit=${LIMIT}&skip=${skip}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch products for category: ${category}`);
    }
    // console.log(response);
    return await response.json();
  } catch (error) {
    throw error;
  }
};


export const fetchProductCategoriesApi = async (): Promise<string[]> => {
  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  const data = await response.json();
  return data.map((item: any) => typeof item === "string" ? item : item.slug);
};


export const searchProductsApi = async (query: string, skip: number= 0): Promise<Product[]> => {
    const encodedQuery = encodeURIComponent(query.trim());         //converts spaces and special symbols into safe URL codes so user input doesn't break your API link.
    const response = await fetch(`${API_URL}/search?q=${encodedQuery}&limit=${LIMIT}&skip=${skip}`);

    if (!response.ok) {
      throw new Error(`Search failed with status: ${response.status}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : data.products || [];
};

