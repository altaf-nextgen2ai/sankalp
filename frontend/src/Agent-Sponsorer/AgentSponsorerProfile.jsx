import { useEffect, useState } from "react";
import {
  Loader2,
  Banknote,
  AlertTriangle,
  Wallet,
  Calendar,
  UserCheck,
  Lock,
  IndianRupee,
  Percent,
} from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import { useSelector } from "react-redux";

const AgentSponsorerProfile = () => {
  const { user } = useSelector((state) => state.auth);

  const [pageLoading, setPageLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);
  const [profile, setProfile] = useState(null);

  const [form, setForm] = useState({
    accountHolderName: "",
    accountNumber: "",
    bankName: "",
    branchName: "",
    ifscCode: "",
    upiId: "",
  });

  const fetchProfile = async () => {
    try {
      setPageLoading(true);

      const res = await axiosInstance.get("/agentProfile/my-profile", {
        withCredentials: true,
      });

      if (res?.data?.success) {
        const p = res?.data?.profile || {};

        setProfile(p);

        setForm({
          accountHolderName: p?.bankDetails?.accountHolderName || "",
          accountNumber: p?.bankDetails?.accountNumber || "",
          bankName: p?.bankDetails?.bankName || "",
          branchName: p?.bankDetails?.branchName || "",
          ifscCode: p?.bankDetails?.ifscCode || "",
          upiId: p?.bankDetails?.upiId || "",
        });
      }
    } catch (err) {
      console.error("Fetch profile error:", err);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBtnLoading(true);

    try {
      const hasBankDetails = !!profile?.bankDetails?.accountNumber;

      if (hasBankDetails) {
        // UPDATE
        await axiosInstance.put("/agentProfile/update-bank-details", form, {
          withCredentials: true,
        });
      } else {
        // CREATE
        await axiosInstance.post("/agentProfile/create-bank-details", form, {
          withCredentials: true,
        });
      }

      await fetchProfile();
    } catch (err) {
      console.error(err);
    } finally {
      setBtnLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* HEADER */}
      <Section>
        <h2 className="text-2xl font-bold text-gray-800">
          {`${user?.role?.toUpperCase() || "USER"} PROFILE`}
        </h2>
        <p className="text-gray-500 mt-1">
          Complete overview of your account, earnings & KYC status
        </p>

        <StatusRow label="KYC Status" value={profile?.kycStatus || "N/A"} />

        {profile?.kycRejectedReason && (
          <Alert text={profile.kycRejectedReason} />
        )}
      </Section>

      {/* COMMISSION */}
      <Section title="Commission & Referral" icon={<Percent />}>
        <Grid>
          <div className="bg-gray-50 border rounded-xl p-4">
            <p className="text-sm text-gray-500">Referral Code</p>
            <p className="text-lg font-mono font-semibold text-gray-800">
              {profile?.code || "—"}
            </p>
          </div>

          <div className="bg-gray-50 border rounded-xl p-4">
            <p className="text-sm text-gray-500">Commission Rate</p>
            <p className="text-lg font-semibold text-green-600">
              {profile?.commissionRate ?? 0}%
            </p>
          </div>

          <div className="bg-gray-50 border rounded-xl p-4">
            <p className="text-sm text-gray-500">Commission Control</p>

            {profile?.commissionOverrideByAdmin ? (
              <span className="inline-block mt-1 px-3 py-1 text-xs rounded-full bg-red-100 text-red-700 font-medium">
                Controlled by Admin
              </span>
            ) : (
              <span className="inline-block mt-1 px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                Standard Rate
              </span>
            )}
          </div>
        </Grid>
      </Section>

      {/* WALLET */}
      <Section title="Wallet Overview" icon={<Wallet />}>
        <Grid>
          <Stat
            label="Wallet Balance"
            value={profile?.wallet?.walletBalance ?? 0}
          />
          <Stat
            label="Pending Commission"
            value={profile?.wallet?.pendingCommission ?? 0}
          />
          <Stat
            label="Total Earned"
            value={profile?.wallet?.totalCommissionEarned ?? 0}
          />
          <Stat
            label="Total Paid"
            value={profile?.wallet?.totalCommissionPaid ?? 0}
          />
        </Grid>

        {profile?.wallet?.lastPayoutAt && (
          <SmallText
            icon={<Calendar />}
            text={`Last payout: ${new Date(
              profile.wallet.lastPayoutAt
            ).toLocaleString()}`}
          />
        )}
      </Section>

      {/* ACCOUNT STATUS */}
      <Section title="Account Status" icon={<UserCheck />}>
        <Grid>
          <StatusBadge label="Active" value={!!profile?.isActive} positive />
          <StatusBadge label="Blocked" value={!!profile?.isBlocked} />
          <Info label="Risk Level" value={profile?.riskLevel || "N/A"} />
          <Info
            label="Payout Hold"
            value={profile?.payoutHold ? "Yes" : "No"}
          />
        </Grid>

        {profile?.blockedReason && <Alert text={profile.blockedReason} />}
      </Section>

      {/* BANK DETAILS */}
      <Section title="Bank & Payout Details" icon={<Banknote />}>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Grid>
            <Input
              label="Account Holder Name"
              value={form.accountHolderName}
              onChange={(v) => setForm({ ...form, accountHolderName: v })}
            />
            <Input
              label="Account Number"
              value={form.accountNumber}
              onChange={(v) => setForm({ ...form, accountNumber: v })}
            />
            <Input
              label="Bank Name"
              value={form.bankName}
              onChange={(v) => setForm({ ...form, bankName: v })}
            />
            <Input
              label="Branch Name"
              value={form.branchName}
              onChange={(v) => setForm({ ...form, branchName: v })}
            />
            <Input
              label="IFSC Code"
              value={form.ifscCode}
              onChange={(v) => setForm({ ...form, ifscCode: v })}
            />
            <Input
              label="UPI ID"
              value={form.upiId}
              onChange={(v) => setForm({ ...form, upiId: v })}
            />
          </Grid>

          <button
            type="submit"
            disabled={btnLoading}
            className="px-6 py-3 bg-orange-500 text-white rounded-xl flex items-center gap-2 disabled:opacity-60"
          >
            {btnLoading && <Loader2 className="w-5 h-5 animate-spin" />}
            {profile?.bankDetails?.accountNumber
              ? "Update Bank Details"
              : "Save Bank Details"}
          </button>
        </form>
      </Section>

      {/* META */}
      <Section title="Account Metadata" icon={<Lock />}>
        {profile?.createdAt && (
          <SmallText
            text={`Created: ${new Date(profile.createdAt).toLocaleString()}`}
          />
        )}
        {profile?.updatedAt && (
          <SmallText
            text={`Updated: ${new Date(profile.updatedAt).toLocaleString()}`}
          />
        )}
        {profile?.approvedAt && (
          <SmallText
            text={`Approved: ${new Date(profile.approvedAt).toLocaleString()}`}
          />
        )}
      </Section>
    </div>
  );
};

/* ================= REUSABLE UI ================= */

const Section = ({ title, icon, children }) => (
  <div className="bg-white rounded-2xl shadow p-6 space-y-4">
    {title && (
      <h3 className="text-lg font-semibold flex items-center gap-2">
        {icon} {title}
      </h3>
    )}
    {children}
  </div>
);

const Grid = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const Input = ({ label, value, onChange }) => (
  <div>
    <label className="text-sm text-gray-600">{label}</label>
    <input
      className="w-full mt-1 border rounded-xl px-3 py-2"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const Stat = ({ label, value }) => (
  <div className="p-4 bg-gray-50 rounded-xl">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-xl font-bold flex items-center gap-1">
      <IndianRupee size={16} /> {value}
    </p>
  </div>
);

const Info = ({ label, value }) => (
  <div className="p-4 bg-gray-50 rounded-xl">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-semibold">{value}</p>
  </div>
);

const StatusBadge = ({ label, value, positive }) => (
  <div className="p-4 bg-gray-50 rounded-xl">
    <p className="text-sm text-gray-500">{label}</p>
    <span
      className={`inline-block mt-1 px-3 py-1 rounded-full text-sm ${
        value
          ? positive
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
          : "bg-gray-200"
      }`}
    >
      {value ? "Yes" : "No"}
    </span>
  </div>
);

const StatusRow = ({ label, value }) => (
  <p className="text-sm font-medium mt-2">
    {label}: <span className="capitalize">{value}</span>
  </p>
);

const Alert = ({ text }) => (
  <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-xl">
    <AlertTriangle size={16} />
    {text}
  </div>
);

const SmallText = ({ text, icon }) => (
  <p className="text-sm text-gray-500 flex items-center gap-2">
    {icon} {text}
  </p>
);

export default AgentSponsorerProfile;
