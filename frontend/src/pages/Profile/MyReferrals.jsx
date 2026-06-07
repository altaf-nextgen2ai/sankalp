import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { User, Mail, Phone, Hash, Calendar } from "lucide-react";

const MyReferrals = () => {
  const [loading, setLoading] = useState(true);
  const [referral, setReferral] = useState(null);
  const [error, setError] = useState("");

  const fetchMyReferrer = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get("/referral/my-referrer");
      setReferral(data?.data);
    } catch (err) {
      const message =
        err?.response?.data?.message || "Something went wrong";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyReferrer();
  }, []);

  // 🔄 Loader
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!referral) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-8 text-center text-gray-600 max-w-md w-full">
          <p className="text-lg font-semibold">No Referral Found</p>
          <p className="text-sm mt-2">
            {error}
          </p>
        </div>
      </div>
    );
  }

  // ✅ Referral card
  return (
    <div className="flex justify-center items-start min-h-[50vh] py-10">
      <div className="max-w-7xl w-full">
        <div className="bg-white rounded-2xl shadow-lg border p-6 space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Your Referring Agent
          </h2>

          <div className="space-y-4">
            <InfoRow
              icon={<User />}
              label="Agent Name"
              value={referral.agent.name}
            />
            <InfoRow
              icon={<Mail />}
              label="Email"
              value={referral.agent.email}
            />
            <InfoRow
              icon={<Phone />}
              label="Phone"
              value={referral.agent.phone}
            />
            <InfoRow
              icon={<Hash />}
              label="Referral Code"
              value={referral.referralCode}
            />
            <InfoRow
              icon={<Calendar />}
              label="Referred On"
              value={new Date(referral.referredAt).toLocaleDateString()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-800">{value}</p>
    </div>
  </div>
);

export default MyReferrals;
