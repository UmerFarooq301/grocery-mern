import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useCallback } from "react";

export const useAppDispatch = () => useDispatch();
export const useAppSelector = (selector) => useSelector(selector);

export const useAuth = () => useAppSelector((state) => state.auth);
export const useCart = () => useAppSelector((state) => state.cart);
export const useWishlist = () => useAppSelector((state) => state.wishlist);

export const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      try {
        setStoredValue(value);
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error(error);
      }
    },
    [key]
  );

  return [storedValue, setValue];
};

export const useIsInWishlist = (productId) => {
  const { products } = useWishlist();
  return products.some((p) => (p._id || p) === productId);
};