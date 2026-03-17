import { useCallback, useEffect, useMemo, useState } from "react";
import { addToCart, getCart, removeCartItem, updateCartItem } from "../services/cartService";
import { getBrands, getCategories } from "../services/productService";
import { getWishlist, toggleWishlist } from "../services/wishlistService";

export default function useShopData(isAuthenticated) {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart([]);
      return;
    }
    try {
      const data = await getCart();
      setCart(data.items || []);
    } catch {
      setCart([]);
    }
  }, [isAuthenticated]);

  const refreshWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist([]);
      return;
    }
    try {
      const data = await getWishlist();
      setWishlist(data.items || []);
    } catch {
      setWishlist([]);
    }
  }, [isAuthenticated]);

  const addProductToCart = useCallback(
    async (product, quantity = 1) => {
      await addToCart(product.id, quantity);
      await refreshCart();
    },
    [refreshCart]
  );

  const updateProductQuantity = useCallback(
    async (itemId, quantity) => {
      await updateCartItem(itemId, quantity);
      await refreshCart();
    },
    [refreshCart]
  );

  const removeProductFromCart = useCallback(
    async (itemId) => {
      await removeCartItem(itemId);
      await refreshCart();
    },
    [refreshCart]
  );

  const toggleProductWishlist = useCallback(
    async (product) => {
      await toggleWishlist(product.id);
      await refreshWishlist();
    },
    [refreshWishlist]
  );

  useEffect(() => {
    if (!isAuthenticated) return;

    const load = async () => {
      try {
        const [cats, brs] = await Promise.all([getCategories(), getBrands()]);
        setCategories(cats.map((item) => item.name));
        setBrands(brs.map((item) => item.name));
      } catch {
        setCategories([]);
        setBrands([]);
      }
    };

    load();
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
    refreshWishlist();
  }, [refreshCart, refreshWishlist]);

  const wishlistIds = useMemo(() => wishlist.map((item) => item.product.id), [wishlist]);

  return {
    categories,
    brands,
    cart,
    wishlist,
    wishlistIds,
    refreshCart,
    refreshWishlist,
    addProductToCart,
    updateProductQuantity,
    removeProductFromCart,
    toggleProductWishlist
  };
}
