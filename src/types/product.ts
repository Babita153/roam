export type Product = {
    id: number;
    price: number;
    title: string;
    description: string;
    category: string;
    thumbnail?: string;
};

export type EssentialsHeaderProps = {
    categories: string[];
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
    totalItems: number;
    cartItems: number;
    wishlistItems: number;
};

export type EssentialsProps = {
    navigation:{
        navigate: (screenName: string) => void;
    }
};
