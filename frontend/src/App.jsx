import { Routes, Route, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

/* Public Pages */
import LandingPage from "./pages/LandingPage";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Products from "./pages/Product/Products";
import ProductDetails from "./pages/Product/ProductDetails";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/checkout/Checkout";
import Profile from "./pages/Profile/Profile";
import OrderHistory from "./pages/Order/OrderHistory";
import Wishlist from "./pages/Wishlist/Wishlist";
import SearchResults from "./pages/SearchResults";
import FAQ from "./pages/FAQ";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import VerifyIdentity from "./pages/Auth/VerifyIdentity";

import UserDashboard from "./pages/Dashboard/UserDashboard";

import AgentDashboard from "./Agent-Sponsorer/AgentDashboard";
import AgentProfile from "./Agent-Sponsorer/AgentProfile";
import Referrals from "./Agent-Sponsorer/Referrals";

import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";

import ProtectedRoute from "./components/ProtectedRoute";

import { CartProvider } from "./context/CartContext";

import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import Unauthorized from "./components/Unauthorized";
// import AgentSponsorerProfile from "./Agent-Sponsorer/AgentSponsorerProfile";

import { Toaster } from "react-hot-toast";
import AdminProfile from "./admin/AdminProfile";
import CodOrderCollections from "./admin/CodOrderCollections";
import OrderStatusHistory from "./admin/OrderStatusHistory";
import AdminReferrals from "./admin/AdminReferrals";
import AdminDashboard from "./admin/AdminDashboard";
import Order from "./admin/Order";
import PaymentPage from "./admin/PaymentPage";
import AdminBilling from "./admin/AdminBilling";
import AdminCommissionLedger from "./admin/AdminCommissionLedger";
import AdminAgentSponsorerProfile from "./admin/AdminAgentSponsorerProfile";
import AgentBilling from "./Agent-Sponsorer/AgentBilling";
import AgentCommissionLedger from "./Agent-Sponsorer/AgentCommissionLedger";
import Product from "./admin/Product";
import ProductCategory from "./admin/ProductCategory";
import ProductDescription from "./admin/ProductDescription";
import UserProfile from "./admin/UserProfile";
import UserDetails from "./Agent-Sponsorer/UserDetails";
import Stock from "./admin/Stock";

function App() {
  const location = useLocation();

  const hideLayout =
    location.pathname.startsWith("/agent-dashboard") ||
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/verification-page" ||
    location.pathname.startsWith("/admin-dashboard");

  return (
    <AuthProvider>
      <CartProvider>
        {!hideLayout && <Navbar />}

        <Routes>
          {/* ================= PUBLIC ================= */}
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route path="/" element={<LandingPage allowedRoles={["user"]} />} />
          <Route path="/about" element={<About allowedRoles={["user"]} />} />
          <Route
            path="/contact"
            element={<Contact allowedRoles={["user"]} />}
          />
          <Route
            path="/products"
            element={<Products allowedRoles={["user"]} />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetails allowedRoles={["user"]} />}
          />
          <Route path="/cart" element={<Cart allowedRoles={["user"]} />} />
          <Route
            path="/checkout"
            element={<Checkout allowedRoles={["user"]} />}
          />
          <Route
            path="/search"
            element={<SearchResults allowedRoles={["user"]} />}
          />
          <Route path="/faq" element={<FAQ />} allowedRoles={["user"]} />
          <Route
            path="/privacy"
            element={<Privacy allowedRoles={["user"]} />}
          />
          <Route path="/terms" element={<Terms />} allowedRoles={["user"]} />

          {/* ================= AUTH ================= */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/verification-page"
            element={<VerifyIdentity allowedRoles={["agent", "sponsorer"]} />}
          />

          {/* ================= USER ================= */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <OrderHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/wishlist"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          <Route
            path="/agent-dashboard"
            element={
              <ProtectedRoute allowedRoles={["agent", "sponsorer"]}>
                <AgentDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<AgentProfile />} />
            <Route path="profile" element={<AgentProfile />} />
            {/* <Route path="agent-profile" element={<AgentSponsorerProfile />} /> */}
            <Route path="referrals" element={<Referrals />} />
            <Route path="user-details" element={<UserDetails />} />
            <Route path="billing" element={<AgentBilling />} />
            <Route path="commission" element={<AgentCommissionLedger />} />
          </Route>

          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminProfile />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="user-profile" element={<UserProfile />} />
            <Route
              path="agent-profile"
              element={<AdminAgentSponsorerProfile />}
            />
            <Route path="product" element={<Product />} />
            <Route path="product-category" element={<ProductCategory />} />
            <Route path="stock" element={<Stock />} />
            <Route
              path="product-description/:productId"
              element={<ProductDescription />}
            />
            <Route path="orders" element={<Order />} />
            <Route
              path="cod-order-collection"
              element={<CodOrderCollections />}
            />
            <Route
              path="orderStatus-history"
              element={<OrderStatusHistory />}
            />
            <Route path="payment" element={<PaymentPage />} />
            <Route path="referrals" element={<AdminReferrals />} />
            <Route
              path="commission-ledger"
              element={<AdminCommissionLedger />}
            />
            <Route path="billing" element={<AdminBilling />} />
          </Route>

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardRouter />
              </ProtectedRoute>
            }
          />
        </Routes>

        {!hideLayout && <Footer />}

        <Toaster />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

const DashboardRouter = () => {
  const { user } = useSelector((state) => state.auth);

  if (user?.role === "admin" || user?.role === "super_admin") {
    return <AdminDashboard />;
  }

  return <UserDashboard />;
};
