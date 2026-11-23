import { useWishlistContext } from "@/context/WishlistContext";
import { Product } from "@/types/product";
// import { toggleWishlist } from "@/screens/redux/wishlistSlice";
// import { useDispatch, useSelector } from "react-redux";

export const useWishlist = () => {
    const { items, toggleWishlist } = useWishlistContext();

    const handleToggle = (product: Product) => {toggleWishlist(product)};

    const wishlistCount = items.length;

    return {
        wishlistItems: items, 
        wishlistCount,
        toggleWishlist: handleToggle,
    };
};


// const dispatch = useDispatch();
// const wishlistItems = useSelector((state: any) => state.wishlist.items);

// const handleToggle = (product: Product) => {
//     dispatch(toggleWishlist(product));
// }