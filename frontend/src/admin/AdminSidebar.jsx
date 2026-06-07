import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  User,
  UserCheck,
  Users,
  Percent,
  Receipt,
  Package,
  Clock,
  CreditCard,
  ShoppingCart,
  LogOut,
  Warehouse,
  Layers,
  UsersRound,
  UserCircle,
  Box,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";
import { logout } from "../redux/authslice";
import { useState } from "react";

const AdminSidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.post("/user/logout");

      if (data.success) {
        toast.dismiss();
        toast.success(data.message || "Logged out successfully!");
        dispatch(logout());
        navigate("/login");
      } else {
        toast.dismiss();
        toast.error(data.message || "Logout failed");
      }
    } catch (error) {
      toast.dismiss();
      const message = error.response?.data?.message || "Logout failed";
      toast.error(message);
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="w-16 md:w-64 h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      {/* HEADER */}
      <div className="hidden md:flex flex-col items-center gap-2 px-6 py-5 border-b border-gray-200">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center font-bold shadow">
          {user ? user.name.charAt(0).toUpperCase() : "A"}
        </div>

        <span className="text-lg font-semibold text-gray-900 truncate">
          {user ? user.name : "Agent Panel"}
        </span>

        {user && (
          <span className="text-xs text-gray-500 capitalize">{user.role}</span>
        )}
      </div>

      <nav className="flex-1 px-2 md:px-3 py-4 space-y-1 overflow-y-auto">
        <SidebarItem
          to="/admin-dashboard/profile"
          icon={<UserCircle size={20} />}
          label="Profile"
          active={location.pathname === "/admin-dashboard/profile"}
        />

        <SidebarItem
          to="/admin-dashboard/user-profile"
          icon={<Users size={20} />}
          label="User Profile"
          active={location.pathname === "/admin-dashboard/user-profile"}
        />

        <SidebarItem
          to="/admin-dashboard/agent-profile"
          icon={<UsersRound size={20} />}
          label="Team Profile"
          active={location.pathname === "/admin-dashboard/agent-profile"}
        />

        <SidebarItem
          to="/admin-dashboard/product"
          icon={<Box size={20} />}
          label="Product"
          active={location.pathname === "/admin-dashboard/product"}
        />

        <SidebarItem
          to="/admin-dashboard/product-category"
          icon={<Layers size={20} />}
          label="Product Category"
          active={location.pathname === "/admin-dashboard/product-category"}
        />

        <SidebarItem
          to="/admin-dashboard/stock"
          icon={<Warehouse size={20} />}
          label="Stock"
          active={location.pathname === "/admin-dashboard/stock"}
        />

        {/* <SidebarItem
          to="/admin-dashboard/product-description"
          icon={<User size={20} />}
          label="Product Description"
          active={location.pathname === "/admin-dashboard/product-description"}
        /> */}

        <SidebarItem
          to="/admin-dashboard/orders"
          icon={<ShoppingCart size={20} />}
          label="Orders"
          active={location.pathname === "/admin-dashboard/orders"}
        />

        <SidebarItem
          to="/admin-dashboard/cod-order-collection"
          icon={<Package size={20} />}
          label={`${user?.role || "Agent"} Order Collection`}
          active={location.pathname === "/admin-dashboard/cod-order-collection"}
        />

        <SidebarItem
          to="/admin-dashboard/orderStatus-history"
          icon={<Clock size={20} />}
          label={`${user?.role || "Agent"} Order Status`}
          active={location.pathname === "/admin-dashboard/orderStatus-history"}
        />

        <SidebarItem
          to="/admin-dashboard/payment"
          icon={<CreditCard size={20} />}
          label="Payout"
          active={location.pathname === "/admin-dashboard/payment"}
        />

        <SidebarItem
          to="/admin-dashboard/referrals"
          icon={<Users size={20} />}
          label="Referrals"
          active={location.pathname === "/admin-dashboard/referrals"}
        />
        <SidebarItem
          to="/admin-dashboard/commission-ledger"
          icon={<Percent size={20} />}
          label="Commission"
          active={location.pathname === "/admin-dashboard/commission-ledger"}
        />

        <SidebarItem
          to="/admin-dashboard/billing"
          icon={<Receipt size={20} />}
          label="Billing"
          active={location.pathname === "/admin-dashboard/billing"}
        />
        <div className="px-2 py-1 pt-5">
          <button
            onClick={handleLogout}
            disabled={loading} // disable button while loading
            className={`w-full flex items-center justify-center gap-3 px-3 py-4 text-sm font-medium rounded-md text-white transition ${
              loading
                ? "bg-red-400 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            ) : (
              <>
                <LogOut size={20} />
                Logout
              </>
            )}
          </button>
        </div>
      </nav>

      {/* FOOTER */}
      <div className="hidden md:block px-6 py-4 border-t border-gray-200 text-xs text-gray-500">
        © 2025 Agent System
      </div>
    </aside>
  );
};

const SidebarItem = ({ to, icon, label, active }) => {
  return (
    <NavLink
      to={to}
      className={`
        group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
        ${
          active
            ? "bg-orange-50 text-orange-600 font-semibold shadow-sm"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        }
      `}
    >
      <div
        className={`p-2 rounded-lg transition-colors ${
          active ? "bg-orange-100" : "bg-gray-100 group-hover:bg-gray-200"
        }`}
      >
        {icon}
      </div>

      <span className="hidden md:block truncate">{label}</span>
    </NavLink>
  );
};

export default AdminSidebar;
