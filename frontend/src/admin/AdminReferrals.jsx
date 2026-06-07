import React, { useEffect, useState } from "react";
import Select from "react-select";
import { toast } from "react-hot-toast";
import axiosInstance from "../utils/axiosInstance";

const ROLE_OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "agent", label: "Agent" },
  { value: "sponsorer", label: "Sponsorer" },
  { value: "user", label: "User" },
];

const VALIDITY_OPTIONS = [
  { value: "true", label: "Valid" },
  { value: "false", label: "Invalid" },
];

const AdminReferrals = () => {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [openSponsorId, setOpenSponsorId] = useState(null);
  const [openAgentId, setOpenAgentId] = useState(null);

  const [filters, setFilters] = useState({
    referrerRole: "",
    referredRole: "",
    isValid: "",
    startDate: "",
    endDate: "",
  });

  const fetchReferrals = async () => {
    try {
      setLoading(true);

      const params = { page, limit };

      if (filters.referrerRole) params.referrerRole = filters.referrerRole;
      if (filters.referredRole) params.referredRole = filters.referredRole;
      if (filters.isValid !== "") params.isValid = filters.isValid === "true";
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;

      const { data } = await axiosInstance.get("/referral/all-referrals", {
        params,
      });

      setReferrals(data.data || []);
      setTotal(data.totalSponsors || 0);
    } catch (e) {
      console.error("[fetchReferrals]", e);
      toast.error("Failed to fetch referrals");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(1);
  };

  useEffect(() => {
    fetchReferrals();
  }, [page, filters]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">
          Admin Referrals Dashboard
        </h2>
        <p className="text-gray-600 text-sm">
          View all referral records with complete details including referrer,
          referred user, roles, validity status, and timestamps. Use filters to
          refine your search and explore invalid referrals with reasons.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            placeholder="Referrer Role"
            options={ROLE_OPTIONS}
            value={ROLE_OPTIONS.find((r) => r.value === filters.referrerRole)}
            onChange={(val) =>
              handleFilterChange("referrerRole", val?.value || "")
            }
          />
          <Select
            placeholder="Referred Role"
            options={ROLE_OPTIONS}
            value={ROLE_OPTIONS.find((r) => r.value === filters.referredRole)}
            onChange={(val) =>
              handleFilterChange("referredRole", val?.value || "")
            }
          />
          <Select
            placeholder="Validity"
            options={VALIDITY_OPTIONS}
            value={VALIDITY_OPTIONS.find((v) => v.value === filters.isValid)}
            onChange={(val) => handleFilterChange("isValid", val?.value || "")}
          />
          <input
            type="date"
            className="border rounded px-3 py-2"
            value={filters.startDate}
            onChange={(e) => handleFilterChange("startDate", e.target.value)}
            placeholder="Start Date"
          />
          <input
            type="date"
            className="border rounded px-3 py-2"
            value={filters.endDate}
            onChange={(e) => handleFilterChange("endDate", e.target.value)}
            placeholder="End Date"
          />
        </div>
      </div>

      <div className="w-full p-6 space-y-6 bg-gray-50">
        <div className="space-y-4">
          {loading ? (
            <p className="text-gray-500">Loading referrals...</p>
          ) : referrals.length === 0 ? (
            <p className="text-gray-500">No referrals found</p>
          ) : (
            referrals.map((sponsor) => {
              const isSponsorOpen = openSponsorId === sponsor.id;

              return (
                <div
                  key={sponsor.id}
                  className="bg-white rounded-2xl shadow p-5"
                >
                  <div
                    onClick={() => {
                      setOpenSponsorId(isSponsorOpen ? null : sponsor.id);
                      setOpenAgentId(null);
                    }}
                    className="cursor-pointer flex justify-between items-center"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-indigo-700">
                        {sponsor.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        Sponsorer · {sponsor.referralCode}
                      </p>
                    </div>

                    <span className="text-xl">{isSponsorOpen ? "▾" : "▸"}</span>
                  </div>

                  {/* ================= AGENTS ================= */}
                  {isSponsorOpen && (
                    <div className="mt-4 pl-5 border-l space-y-3">
                      {sponsor.children.length === 0 ? (
                        <p className="text-sm text-gray-400">
                          No agents under this sponsorer
                        </p>
                      ) : (
                        sponsor.children.map((agent) => {
                          const isAgentOpen = openAgentId === agent.id;

                          return (
                            <div key={agent.id}>
                              {/* ---------- AGENT (CLICKABLE) ---------- */}
                              <div
                                onClick={() =>
                                  setOpenAgentId(isAgentOpen ? null : agent.id)
                                }
                                className="cursor-pointer flex justify-between items-center bg-gray-50 rounded-lg p-3"
                              >
                                <div>
                                  <p className="font-medium text-blue-700">
                                    {agent.name}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Agent · {agent.referralCode}
                                  </p>
                                </div>

                                <span>{isAgentOpen ? "▾" : "▸"}</span>
                              </div>

                              {/* ---------- USERS ---------- */}
                              {isAgentOpen && (
                                <div className="mt-2 ml-5 border-l pl-4 space-y-2">
                                  {agent.children.length === 0 ? (
                                    <p className="text-xs text-gray-400">
                                      No users under this agent
                                    </p>
                                  ) : (
                                    agent.children.map((user) => (
                                      <div
                                        key={user.id}
                                        className="flex justify-between bg-white p-2 rounded shadow-sm"
                                      >
                                        <span className="text-sm">
                                          {user.name}
                                        </span>
                                        <span className="text-xs font-mono text-gray-400">
                                          {user.referralCode}
                                        </span>
                                      </div>
                                    ))
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* ---------------- PAGINATION ---------------- */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-4 space-x-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-3 py-1 border rounded">
              {page} / {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReferrals;
