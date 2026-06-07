import { useSelector } from "react-redux";
import {
  Mail,
  Smartphone,
  UserCheck,
  ShieldCheck,
  Globe,
  Clock,
  Link as LinkIcon,
  X,
  Loader,
} from "lucide-react";
import { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import AgentSponsorerProfile from "./AgentSponsorerProfile";

const AgentProfile = () => {
  const { user } = useSelector((state) => state.auth);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [referralLink, setReferralLink] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  const profileItems = [
    { label: "Name", value: user.name, icon: <UserCheck size={18} /> },
    { label: "Email", value: user.email, icon: <Mail size={18} /> },
    { label: "Phone", value: user.phone, icon: <Smartphone size={18} /> },
    { label: "Role", value: user.role, icon: <ShieldCheck size={18} /> },
    {
      label: "Status",
      value: user.isActive ? "Active" : "Inactive",
      icon: <UserCheck size={18} />,
    },
    {
      label: "KYC Status",
      value: user.kycStatus,
      icon: <ShieldCheck size={18} />,
    },
    { label: "Language", value: user.language, icon: <Globe size={18} /> },
    {
      label: "Last Active",
      value: new Date(user.lastActive).toLocaleString(),
      icon: <Clock size={18} />,
    },
    {
      label: "Email Verified",
      value: user.isEmailVerified ? "Yes" : "No",
      icon: <Mail size={18} />,
    },
    {
      label: "Two-Factor Auth",
      value: user.isTwoFactorEnabled ? "Enabled" : "Disabled",
      icon: <ShieldCheck size={18} />,
    },
  ];

  const fetchReferralLink = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.post(
        "/user/generate-code",
        {},
        { withCredentials: true }
      );
      setReferralLink(data.referral.referralLink);
      setIsModalOpen(true);
    } catch (error) {
      const message = error.response?.data?.message;
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="relative max-w-7xl mx-auto p-6 md:p-10 bg-white shadow-md rounded-2xl mt-4 mb-10">
        {/* Referral Button */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <button
            onClick={fetchReferralLink}
            className="bg-orange-500 text-white px-5 py-2 rounded-full shadow-lg hover:bg-orange-600 transition flex items-center gap-2 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? (
              <Loader className="animate-spin" size={16} />
            ) : (
              <LinkIcon size={16} />
            )}
            {loading ? "Loading..." : "Referral Link"}
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6 mt-12 text-center md:text-left">
          Agent / Sponsor Profile
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profileItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="p-3 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <p className="text-sm text-gray-500">{item.label}</p>
                <p className="text-gray-800 font-medium">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl w-full max-w-md relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Your Referral Link
              </h3>
              <input
                type="text"
                readOnly
                value={referralLink || "Loading..."}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-gray-100"
              />
              <button
                onClick={() => navigator.clipboard.writeText(referralLink)}
                disabled={!referralLink || loading}
                className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
              >
                Copy Link
              </button>
            </div>
          </div>
        )}
      </div>
      <AgentSponsorerProfile />
    </>
  );
};

export default AgentProfile;
