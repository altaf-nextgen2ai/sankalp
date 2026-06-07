import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "./Sidebar";

const AgentDashboard = () => {
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const titleMap = {
    "/agent-dashboard/profile": "Profile",
    // "/agent-dashboard/agent-profile": `${user?.role || "Agent"} Profile`,
    "/agent-dashboard/referrals": "Referrals",
    "/agent-dashboard/billing": "Billings",
    "/agent-dashboard/commission": "Commission",
    "/agent-dashboard/user-details": "User Details",

  };

  return (
    <div className="h-screen flex overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/90 backdrop-blur border-b border-gray-200 px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="min-w-0">
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900 truncate">
              {titleMap[location.pathname] || "Dashboard"}
            </h1>
            <p className="text-sm text-gray-500 truncate">
              {user
                ? `${user.name} • ${user.role}`
                : "Agent / Sponsor Control Panel"}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {user && (
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
            )}

            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center font-semibold shadow">
                {user ? user.name.charAt(0).toUpperCase() : "A"}
              </div>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 border-2 border-white rounded-full" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AgentDashboard;
