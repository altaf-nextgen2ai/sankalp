import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Select from "react-select";
import axiosInstance from "../utils/axiosInstance";

const rolesOptions = [
  { value: "agent", label: "Agent" },
  { value: "sponsorer", label: "Sponsorer" },
];

const kycOptions = [
  { value: "pending", label: "Pending" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
];

const riskOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const AdminAgentSponsorerProfile = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    kycStatus: "",
    riskLevel: "",
    isActive: "",
    isBlocked: "",
  });
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedAgent, setSelectedAgent] = useState(null);
  const [kycUpdateStatus, setKycUpdateStatus] = useState("");
  const [kycUpdateReason, setKycUpdateReason] = useState("");

  const fetchAgents = async () => {
    try {
      setLoading(true);
      const params = { page, limit, ...filters };
      const { data } = await axiosInstance.get("/agentProfile/all-agents", {
        params,
      });
      setAgents(data.users);
      setTotalPages(data.pagination.totalPages);
    } catch (error) {
      const message = error.response?.data?.message || "Error fetching agents";
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, [page, filters]);

  const fetchSingleAgent = async (id) => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get(`/agentProfile/${id}/agent`);
      setSelectedAgent(data.agent);
    } catch (error) {
      const message = error.response?.data?.message || "Error fetching agent";
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  const updateKyc = async () => {
    if (!kycUpdateStatus) return toast.error("Select KYC status");
    try {
      setLoading(true);
      const { data } = await axiosInstance.patch(
        `/agentProfile/kyc-status/${selectedAgent.user._id}`,
        { kycStatus: kycUpdateStatus, reason: kycUpdateReason },
      );
      if (data.success) {
        toast.success(data.message);
        fetchAgents();
        setSelectedAgent(null);
        setKycUpdateStatus("");
        setKycUpdateReason("");
      }
    } catch (error) {
      const message = error.response?.data?.message || "Error updating KYC";
      toast.error(message);
      console.log(message);
    } finally {
      setLoading(false);
    }
  };

  const goToPage = (num) => {
    if (num >= 1 && num <= totalPages) setPage(num);
  };

  const toggleActiveStatus = async (agentId, currentStatus) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(
        `/agentProfile/toggle/${agentId}`,
        {
          isActive: !currentStatus,
        },
      );

      if (data.success) {
        toast.success(data.message);

        setAgents((prev) =>
          prev.map((agent) =>
            agent.user._id === agentId
              ? {
                  ...agent,
                  user: {
                    ...agent.user,
                    isActive: data.data.isActive,
                  },
                  profile: {
                    ...agent.profile,
                    isActive: data.data.isActive,
                  },
                }
              : agent,
          ),
        );
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  const toggleBlockStatus = async (agentId, currentBlocked) => {
    try {
      setLoading(true);

      const payload = {
        isBlocked: !currentBlocked,
      };

      if (!currentBlocked) {
        payload.reason = "Blocked by admin";
      }

      const { data } = await axiosInstance.patch(
        `/agentProfile/block/${agentId}`,
        payload,
      );

      if (data.success) {
        toast.success(data.message);

        setAgents((prev) =>
          prev.map((agent) =>
            agent.user._id === agentId
              ? {
                  ...agent,
                  profile: {
                    ...agent.profile,
                    isBlocked: data.data.isBlocked,
                    blockedReason: data.data.blockedReason,
                    isActive: data.data.isActive,
                  },
                }
              : agent,
          ),
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update block status",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Admin Team Profiles</h1>

      {/* Filters */}
      <div className="bg-white p-4 rounded shadow-md flex flex-wrap gap-4 items-center">
        <input
          type="text"
          placeholder="Search by name, email, phone"
          className="p-2 border rounded flex-1"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <Select
          options={rolesOptions}
          placeholder="Role"
          className="w-48"
          onChange={(option) =>
            setFilters({ ...filters, role: option?.value || "" })
          }
        />

        <Select
          options={kycOptions}
          placeholder="KYC Status"
          className="w-48"
          onChange={(option) =>
            setFilters({ ...filters, kycStatus: option?.value || "" })
          }
        />

        <Select
          options={riskOptions}
          placeholder="Risk Level"
          className="w-48"
          onChange={(option) =>
            setFilters({ ...filters, riskLevel: option?.value || "" })
          }
        />

        <select
          className="p-2 border rounded"
          value={filters.isActive}
          onChange={(e) => setFilters({ ...filters, isActive: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <select
          className="p-2 border rounded"
          value={filters.isBlocked}
          onChange={(e) =>
            setFilters({ ...filters, isBlocked: e.target.value })
          }
        >
          <option value="">All Block Status</option>
          <option value="true">Blocked</option>
          <option value="false">Unblocked</option>
        </select>

        <button
          onClick={() => goToPage(1)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Apply Filters
        </button>
      </div>

      <div className="space-y-4 w-full max-w-[1920px] mx-auto">
        {loading ? (
          <p className="text-gray-500 text-center">Loading agents...</p>
        ) : agents.length === 0 ? (
          <p className="text-gray-500 text-center">No agents found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {agents.map((agent) => (
              <div
                key={agent.user._id}
                className="bg-white shadow-md rounded-lg p-4 flex flex-col md:flex-row items-center justify-between hover:shadow-xl transition"
              >
                {/* User Info Columns */}
                <div className="flex-1 flex flex-wrap gap-4 md:gap-6 items-center">
                  <div className="w-full md:w-1/5">
                    <p className="font-semibold text-gray-800">
                      {agent.user.name}
                    </p>
                    <p className="text-gray-500 text-sm">{agent.user.role}</p>
                  </div>
                  <div className="w-full md:w-1/5">
                    <p className="text-gray-600 text-sm">{agent.user.email}</p>
                  </div>
                  <div className="w-full md:w-1/5">
                    <p
                      className={`font-medium text-sm ${
                        agent.profile.kycStatus === "verified"
                          ? "text-blue-600"
                          : agent.profile.kycStatus === "pending"
                            ? "text-yellow-600"
                            : "text-red-600"
                      }`}
                    >
                      {agent.profile.kycStatus.toUpperCase()}
                    </p>
                  </div>
                  <div className="w-full md:w-1/5">
                    <p className="text-gray-600 text-sm">
                      {agent.profile.riskLevel.toUpperCase()}
                    </p>
                  </div>
                  <div className="w-full md:w-1/5">
                    <p
                      className={`font-medium text-sm ${
                        agent.user.isActive ? "text-blue-600" : "text-red-600"
                      }`}
                    >
                      {agent.user.isActive ? "Active" : "Inactive"}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                  {/* View Button */}
                  <button
                    onClick={() => fetchSingleAgent(agent.user._id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  >
                    View
                  </button>

                  <button
                    onClick={() =>
                      toggleActiveStatus(agent.user._id, agent.user.isActive)
                    }
                    disabled={loading}
                    className={`px-4 py-2 rounded text-white transition disabled:opacity-50 ${
                      agent.user.isActive
                        ? "bg-gray-600 hover:bg-gray-700"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {agent.user.isActive ? "Deactivate" : "Activate"}
                  </button>

                  <button
                    onClick={() =>
                      toggleBlockStatus(agent.user._id, agent.profile.isBlocked)
                    }
                    disabled={loading}
                    className={`px-4 py-2 rounded text-white transition disabled:opacity-50 ${
                      agent.profile.isBlocked
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-gray-600 hover:bg-gray-700"
                    }`}
                  >
                    {agent.profile.isBlocked ? "Unblock" : "Block"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => goToPage(num)}
                className={`px-4 py-2 rounded ${
                  page === num
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {selectedAgent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 md:p-10">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative p-6 md:p-10 flex flex-col gap-6">
            {/* Close Button */}
            <button
              onClick={() => setSelectedAgent(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-2xl font-bold"
            >
              &times;
            </button>

            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              <h2 className="text-3xl font-bold text-gray-800">
                {selectedAgent.user.name}
              </h2>
              <div className="flex gap-3 flex-wrap">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedAgent.user.isActive
                      ? "bg-blue-100 text-blue-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {selectedAgent.user.isActive ? "Active" : "Inactive"}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedAgent.profile.kycStatus === "verified"
                      ? "bg-blue-100 text-blue-800"
                      : selectedAgent.profile.kycStatus === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {selectedAgent.profile.kycStatus.toUpperCase()}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedAgent.profile.riskLevel === "low"
                      ? "bg-green-100 text-green-800"
                      : selectedAgent.profile.riskLevel === "medium"
                        ? "bg-yellow-200 text-yellow-900"
                        : "bg-red-200 text-red-900"
                  }`}
                >
                  {selectedAgent.profile.riskLevel.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Body: Two Columns on Desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Basic Info */}
              <div className="space-y-3">
                <p>
                  <strong>Email:</strong> {selectedAgent.user.email}
                </p>
                <p>
                  <strong>Phone:</strong> {selectedAgent.user.phone}
                </p>
                <p>
                  <strong>Role:</strong> {selectedAgent.user.role}
                </p>
                {selectedAgent.profile.kycStatus === "rejected" && (
                  <p>
                    <strong>Rejection Reason:</strong>{" "}
                    {selectedAgent.profile.kycRejectedReason}
                  </p>
                )}
                <p>
                  <strong>Bank Name:</strong>{" "}
                  {selectedAgent.profile.bankDetails?.bankName || "N/A"}
                </p>
                <p>
                  <strong>Account Holder:</strong>{" "}
                  {selectedAgent.profile.bankDetails?.accountHolderName ||
                    "N/A"}
                </p>
                <p>
                  <strong>Account Number:</strong>{" "}
                  {selectedAgent.profile.bankDetails?.accountNumber || "N/A"}
                </p>
                <p>
                  <strong>IFSC Code:</strong>{" "}
                  {selectedAgent.profile.bankDetails?.ifscCode || "N/A"}
                </p>
              </div>

              {/* Right Column: Wallet & KYC Update */}
              <div className="space-y-4">
                {/* Wallet Info */}
                <div className="bg-gray-50 p-4 rounded-lg shadow-inner space-y-2">
                  <h3 className="font-semibold text-gray-700">Wallet Info</h3>
                  <p>
                    <strong>Balance:</strong>{" "}
                    {selectedAgent.profile.wallet.walletBalance}
                  </p>
                  <p>
                    <strong>Pending Commission:</strong>{" "}
                    {selectedAgent.profile.wallet.pendingCommission}
                  </p>
                  <p>
                    <strong>Total Earned:</strong>{" "}
                    {selectedAgent.profile.wallet.totalCommissionEarned}
                  </p>
                  <p>
                    <strong>Total Paid:</strong>{" "}
                    {selectedAgent.profile.wallet.totalCommissionPaid}
                  </p>
                </div>

                {/* KYC Update */}
                <div className="bg-gray-50 p-4 rounded-lg shadow-inner space-y-2">
                  <h3 className="font-semibold text-gray-700">
                    Update KYC Status
                  </h3>
                  <select
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400"
                    value={kycUpdateStatus}
                    onChange={(e) => setKycUpdateStatus(e.target.value)}
                  >
                    <option value="">Select Status</option>
                    <option value="pending">Pending</option>
                    <option value="verified">Verified</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  {kycUpdateStatus === "rejected" && (
                    <textarea
                      placeholder="Rejection Reason"
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-red-400"
                      value={kycUpdateReason}
                      onChange={(e) => setKycUpdateReason(e.target.value)}
                    />
                  )}

                  <button
                    onClick={updateKyc}
                    className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    {loading ? "Processing..." : "Update KYC"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAgentSponsorerProfile;
