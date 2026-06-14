import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useAppDispatch, useAuth } from "./hooks/index.js";
import { fetchMe } from "./features/auth/authSlice.js";
import { fetchCart } from "./features/cart/cartSlice.js";
import { fetchWishlist } from "./features/wishlist/wishlistSlice.js";

import PublicLayout from "./components/common/PublicLayout.jsx";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";
import AdminRoute from "./components/common/AdminRoute.jsx";
import Spinner from "./components/ui/Spinner.jsx";

import HomePage from "./pages/customer/HomePage.jsx";
import AboutPage from "./pages/customer/AboutPage.jsx";
import FAQPage from "./pages/customer/FAQPage.jsx";
import ContactPage from "./pages/customer/ContactPage.jsx";
import PolicyPage from "./pages/customer/PolicyPage.jsx";
import ShopPage from "./pages/customer/ShopPage.jsx";
import ProductPage from "./pages/customer/ProductPage.jsx";
import CartPage from "./pages/customer/CartPage.jsx";
import CheckoutPage from "./pages/customer/CheckoutPage.jsx";
import OrderSuccessPage from "./pages/customer/OrderSuccessPage.jsx";

import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";

import AccountLayout from "./pages/account/AccountLayout.jsx";
import ProfilePage from "./pages/account/ProfilePage.jsx";
import OrdersPage from "./pages/account/OrdersPage.jsx";
import WishlistPage from "./pages/account/WishlistPage.jsx";
import AddressesPage from "./pages/account/AddressesPage.jsx";
import ChangePasswordPage from "./pages/account/ChangePasswordPage.jsx";

import AdminLayout from "./pages/admin/AdminLayout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminProducts from "./pages/admin/AdminProducts.jsx";
import AdminCategories from "./pages/admin/AdminCategories.jsx";
import AdminOrders from "./pages/admin/AdminOrders.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";

import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  const dispatch = useAppDispatch();
  const { initializing, isAuthenticated } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      dispatch(fetchMe());
    } else {
      dispatch({ type: "auth/fetchMe/rejected" });
    }
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart());
      dispatch(fetchWishlist());
    }
  }, [isAuthenticated, dispatch]);

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/policy" element={<PolicyPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success/:id" element={<OrderSuccessPage />} />
            <Route path="/account" element={<AccountLayout />}>
              <Route index element={<ProfilePage />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="addresses" element={<AddressesPage />} />
              <Route path="password" element={<ChangePasswordPage />} />
            </Route>
          </Route>
        </Route>
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}