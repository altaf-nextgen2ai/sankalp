import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

const AdminProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axiosInstance.get("/user/me");
        setUser(data.user);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div className="p-4 text-center">Loading...</div>;

  if (!user) return <div className="p-4 text-center">No profile data</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-8">
      <div className="flex flex-col md:flex-row items-center md:items-start bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
        {/* Avatar */}
        <div className="w-28 h-28 rounded-full bg-blue-500 flex items-center justify-center text-white text-4xl font-extrabold shadow-md">
          {user.name[0]}
        </div>

        {/* User Info */}
        <div className="mt-4 md:mt-0 md:ml-6 flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-gray-600 mt-1">{user.email}</p>
          <p className="text-gray-600">{user.phone}</p>

          {/* Badges */}
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold shadow-sm">
              {user.role.toUpperCase()}
            </span>
            <span
              className={`px-4 py-1 rounded-full text-sm font-semibold ${
                user.isActive
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              } shadow-sm`}
            >
              {user.isActive ? "Active" : "Inactive"}
            </span>
            <span
              className={`px-4 py-1 rounded-full text-sm font-semibold ${
                user.isEmailVerified
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              } shadow-sm`}
            >
              {user.isEmailVerified ? "Email Verified" : "Email Not Verified"}
            </span>
            <span
              className={`px-4 py-1 rounded-full text-sm font-semibold ${
                user.isTwoFactorEnabled
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-200 text-gray-700"
              } shadow-sm`}
            >
              2FA {user.isTwoFactorEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-6">
        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">Language</h2>
          <p className="mt-1 text-gray-800">{user.language}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">KYC Status</h2>
          <p className="mt-1 text-gray-800">{user.kycStatus}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">Email Verified</h2>
          <p className="mt-1 text-gray-800">
            {user.isEmailVerified ? "Yes" : "No"}
          </p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">Two Factor Auth</h2>
          <p className="mt-1 text-gray-800">
            {user.isTwoFactorEnabled ? "Enabled" : "Disabled"}
          </p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">Account Status</h2>
          <p className="mt-1 text-gray-800">
            {user.isActive ? "Active" : "Inactive"}
          </p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">Google Auth</h2>
          <p className="mt-1 text-gray-800">
            {user.googleAuth ? "Enabled" : "Disabled"}
          </p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">Login Attempts</h2>
          <p className="mt-1 text-gray-800">{user.loginAttempts}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h2 className="text-sm font-medium text-gray-500">Created At</h2>
          <p className="mt-1 text-gray-800">
            {new Date(user.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
