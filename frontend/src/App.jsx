import { useEffect, useState } from "react";
import { Navigate, Outlet, Route, Routes, useNavigate } from "react-router-dom";
import AIChatAssistant from "./components/AIChatAssistant";
import Navbar from "./components/Navbar";
import useAuth, { AuthProvider } from "./hooks/useAuth";
import useShopData from "./hooks/useShopData";
import { setApiToken } from "./services/apiClient";
import AccountPage from "./pages/AccountPage";
import AddressPage from "./pages/AddressPage";
import CartPage from "./pages/CartPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import OrderTrackingPage from "./pages/OrderTrackingPage";
import PaymentPage from "./pages/PaymentPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import RegisterPage from "./pages/RegisterPage";
import WishlistPage from "./pages/WishlistPage";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AppShell() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const shop = useShopData(auth.isAuthenticated);

  useEffect(() => {
    setApiToken(auth.token);
  }, [auth.token]);

  const logout = () => {
    auth.logout();
    setApiToken(null);
    navigate("/login");
  };

  const context = {
    auth,
    shop,
    searchText,
    setSearchText,
    logout
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={auth.login} />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        element={
          <ProtectedRoute>
            <div className="min-h-screen">
              <Navbar
                searchText={searchText}
                onSearch={setSearchText}
                cartCount={shop.cart.length}
                wishlistCount={shop.wishlist.length}
              />
              <main className="mx-auto max-w-[1500px] px-4 py-4 md:px-6">
                <Outlet context={context} />
              </main>
              <AIChatAssistant />
            </div>
          </ProtectedRoute>
        }
      >
        <Route path="/home" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/address" element={<AddressPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
        <Route path="/orders/:orderId/tracking" element={<OrderTrackingPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/my-orders" element={<MyOrdersPage />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
