import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useSelector } from "react-redux";
import MyReferrals from "./MyReferrals";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("personal");
  // const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { updateProfile, changePasswordContext } = useAuth();
  const { user } = useSelector((state) => state.auth);

  const [profileData, setProfileData] = useState({
    name: "",
    phone: "",
    language: "English",
    address: {
      line1: "",
      city: "",
      state: "",
      zip: "",
    },
  });

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Load user data on component mount
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || "",
        phone: user.phone || "",
        language: user.language || "English",
        address: {
          line1: user.address?.line1 || "",
          city: user.address?.city || "",
          state: user.address?.state || "",
          zip: user.address?.zip || "",
        },
      });
    }
  }, [user]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      const addressField = name.split(".")[1];
      setProfileData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value,
        },
      }));
    } else {
      setProfileData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    if (error) setError("");
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      // Prepare data for backend
      const updateData = {
        name: profileData.name,
        phone: profileData.phone,
        language: profileData.language,
        "address[line1]": profileData.address.line1,
        "address[city]": profileData.address.city,
        "address[state]": profileData.address.state,
        "address[zip]": profileData.address.zip,
      };

      const response = await updateProfile(updateData);

      if (response.success) {
        setSuccess("Profile updated successfully!");
        // AuthContext updateProfile method already updates user state
      } else {
        setError(response.message || "Failed to update profile");
      }
    } catch (err) {
      setError(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await changePasswordContext(passwordData);

      if (response.success) {
        setSuccess("Password changed successfully!");
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        setError(response.message || "Failed to change password");
      }
    } catch (err) {
      setError(err.message || "Failed to change password");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "personal", name: "Personal Information" },
    { id: "addresses", name: "Addresses" },
    { id: "settings", name: "Account Settings" },
    { id: "Referral", name: "My Referral" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-24">
      <div className="container mx-auto px-14">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">My Profile</h1>

        {/* Success/Error Messages */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            {success}
          </div>
        )}

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 overflow-x-auto">
            <div className="flex whitespace-nowrap">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-4 font-medium text-sm sm:text-base transition-colors ${
                    activeTab === tab.id
                      ? "border-b-2 border-orange-600 text-orange-600"
                      : "text-gray-600 hover:text-orange-600"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeTab === "personal" && (
          <div className="bg-[#FAF9F5] border border-stone-200/60 rounded-[2.5rem] p-8 sm:p-10 shadow-[0_30px_70px_rgba(44,42,38,0.01)] text-left relative overflow-hidden transition-all duration-300">
            {/* Header Grid Section */}
            <div className="border-b border-stone-200/60 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700 uppercase block">
                  Account Management
                </span>
                <h2 className="text-2xl font-serif font-bold text-stone-900 tracking-wide">
                  Personal Information
                </h2>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100/30 border border-amber-200/50 rounded-full text-[11px] font-bold text-amber-800 tracking-wide uppercase w-fit">
                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full animate-pulse" />
                Secure Node Connection
              </div>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-10">
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 border-l-2 border-amber-700/60 pl-3">
                  Primary Identity
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* NAME INPUT */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="name"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={profileData.name}
                      onChange={handleProfileChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                      required
                    />
                  </div>

                  {/* PHONE INPUT */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="phone"
                    >
                      Phone Number
                    </label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  {/* EMAIL INPUT (DISABLED STATE BYPASS) */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-400 uppercase"
                      htmlFor="email"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        value={user?.email || ""}
                        className="w-full bg-stone-100/50 px-4 py-3.5 border border-stone-200/80 rounded-xl text-sm text-stone-400 font-medium cursor-not-allowed pr-10"
                        disabled
                      />
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-300 pointer-events-none">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                          />
                        </svg>
                      </div>
                    </div>
                    <p className="text-[11px] text-stone-400 font-semibold tracking-wide mt-1 pl-1">
                      Note: Email address cannot be modified.
                    </p>
                  </div>

                  {/* LANGUAGE INTERFACE SELECT */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="language"
                    >
                      Interface Language
                    </label>
                    <div className="relative">
                      <select
                        id="language"
                        name="language"
                        value={profileData.language}
                        onChange={handleProfileChange}
                        className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium appearance-none cursor-pointer"
                      >
                        <option value="English">English (Global Desk)</option>
                        <option value="Hindi">हिंदी (सनातन माध्यम)</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* BLOCK 2: GEOGRAPHIC COORDINATES / SHIPPING GRID */}
              <div className="space-y-6 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 border-l-2 border-amber-700/60 pl-3">
                  Shipping Coordinates
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* ADDRESS LINE 1 */}
                  <div className="space-y-2 md:col-span-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="address.line1"
                    >
                      Address Line 1
                    </label>
                    <input
                      type="text"
                      id="address.line1"
                      name="address.line1"
                      value={profileData.address.line1}
                      onChange={handleProfileChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                    />
                  </div>

                  {/* CITY */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="address.city"
                    >
                      City
                    </label>
                    <input
                      type="text"
                      id="address.city"
                      name="address.city"
                      value={profileData.address.city}
                      onChange={handleProfileChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                    />
                  </div>

                  {/* STATE */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="address.state"
                    >
                      State
                    </label>
                    <input
                      type="text"
                      id="address.state"
                      name="address.state"
                      value={profileData.address.state}
                      onChange={handleProfileChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                    />
                  </div>

                  {/* ZIP CODE */}
                  <div className="space-y-2 md:col-span-2 lg:col-span-1">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="address.zip"
                    >
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      id="address.zip"
                      name="address.zip"
                      value={profileData.address.zip}
                      onChange={handleProfileChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* KINETIC ACTIONS HUB */}
              <div className="pt-4 border-t border-stone-200/60 flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full sm:w-auto bg-stone-900 hover:bg-amber-800 disabled:bg-stone-300 text-[#FCFBF7] py-4 px-10 text-xs font-bold tracking-widest uppercase rounded-xl transition-colors duration-300 shadow-sm hover:shadow-md cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-white"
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
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <span>Save Changes</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Account Settings Tab */}
        {activeTab === "settings" && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Account Settings
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-3">
                  Change Password
                </h3>
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <div>
                    <label
                      className="block text-gray-700 mb-2"
                      htmlFor="currentPassword"
                    >
                      Current Password
                    </label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>

                  <div>
                    <label
                      className="block text-gray-700 mb-2"
                      htmlFor="newPassword"
                    >
                      New Password
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>

                  <div>
                    <label
                      className="block text-gray-700 mb-2"
                      htmlFor="confirmPassword"
                    >
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? "Updating..." : "Update Password"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Addresses Tab - Placeholder for future implementation */}
        {activeTab === "addresses" && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Addresses
            </h2>
            <p className="text-gray-600">
              Address management feature coming soon...
            </p>
          </div>
        )}

        {activeTab === "Referral" && <MyReferrals />}
      </div>
    </div>
  );
};

export default Profile;
