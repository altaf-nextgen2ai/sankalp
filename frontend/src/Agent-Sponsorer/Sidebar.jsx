import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, User, UserCheck, Users } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";
import { logout } from "../redux/authslice";

const Sidebar = () => {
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

      {/* NAV (only this can scroll if needed) */}
      <nav className="flex-1 px-2 md:px-3 py-4 space-y-1 overflow-y-auto">
        <SidebarItem
          to="/agent-dashboard/profile"
          icon={<User size={20} />}
          label="Profile"
          active={location.pathname === "/agent-dashboard/profile"}
        />

        {/* <SidebarItem
          to="/agent-dashboard/agent-profile"
          icon={<UserCheck size={20} />}
          label={`${user?.role || "Agent"} Profile`}
          active={location.pathname === "/agent-dashboard/agent-profile"}
        /> */}

        <SidebarItem
          to="/agent-dashboard/referrals"
          icon={<Users size={20} />}
          label="Referrals"
          active={location.pathname === "/agent-dashboard/referrals"}
        />
        <SidebarItem
          to="/agent-dashboard/billing"
          icon={<Users size={20} />}
          label="Billing"
          active={location.pathname === "/agent-dashboard/billing"}
        />
        <SidebarItem
          to="/agent-dashboard/commission"
          icon={<Users size={20} />}
          label="Commission"
          active={location.pathname === "/agent-dashboard/commission"}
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

export default Sidebar;
