import React, { useState, useEffect } from "react";
import axios from "../utils/axiosInstance";
import { toast } from "react-hot-toast";
import {
  CheckCircle,
  XCircle,
  RefreshCw,
  Search,
  Trash2,
  RefreshCcw,
} from "lucide-react";

const STATUS_OPTIONS = ["pending", "confirmed", "reversed"];
const ROLE_OPTIONS = ["agent", "sponsorer"];

const AdminCommissionLedger = () => {
  const [ledgers, setLedgers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    status: "",
    beneficiaryRole: "",
    beneficiaryId: "",
    orderId: "",
    startDate: "",
    endDate: "",
    page: 1,
    limit: 20,
  });
  const [totalPages, setTotalPages] = useState(1);
  const [selectedLedger, setSelectedLedger] = useState(null);

  // Fetch all ledgers
  const fetchLedgers = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams(filters).toString();
      const { data } = await axios.get(
        `/commissionLedger/all-commission?${query}`
      );
      if (data.success) {
        setLedgers(data.ledgers);
        setTotalPages(data.totalPages);
        setLoading(false);
      }
    } catch (err) {
      const message = err.response?.data?.message;
      setLoading(false);
      console.error(message);
    }
  };

  useEffect(() => {
    fetchLedgers();
  }, [filters]);

  const handleAction = async (id, action) => {
    try {
      const { data } = await axios.patch(`/commissionLedger/status/${id}`, {
        action,
      });
      if (data.success) {
        toast.success(data.message);
        fetchLedgers();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      toast.error(message);
      console.log(message);
    }
  };

  // Handle pagination
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setFilters({ ...filters, page: newPage });
  };

  const handleSoftDelete = async (id) => {
    try {
      setLoading(true);
      const { data } = await axios.patch(`/commissionLedger/soft-delete/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchLedgers();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      toast.error(message);
      console.log(message);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (id) => {
    try {
      setLoading(true);
      const { data } = await axios.patch(`/commissionLedger/restore/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchLedgers();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      toast.error(message);
      console.log(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Commission Ledger</h2>

      {/* ===== Filters ===== */}
      <div className="bg-white p-4 rounded-lg shadow-md flex flex-wrap gap-4 items-end">
        <div className="flex flex-col">
          <label className="text-sm font-medium">Status</label>
          <select
            className="border outline-none px-2 py-1 rounded"
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value, page: 1 })
            }
          >
            <option value="">All</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Role</label>
          <select
            className="border outline-none px-2 py-1 rounded"
            value={filters.beneficiaryRole}
            onChange={(e) =>
              setFilters({
                ...filters,
                beneficiaryRole: e.target.value,
                page: 1,
              })
            }
          >
            <option value="">All</option>
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Order ID</label>
          <input
            type="text"
            className="border px-2 py-1 rounded outline-none"
            placeholder="Order ID"
            value={filters.orderId}
            onChange={(e) =>
              setFilters({ ...filters, orderId: e.target.value, page: 1 })
            }
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Beneficiary ID</label>
          <input
            type="text"
            className="border px-2 py-1 outline-none rounded"
            placeholder="User ID"
            value={filters.beneficiaryId}
            onChange={(e) =>
              setFilters({ ...filters, beneficiaryId: e.target.value, page: 1 })
            }
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Start Date</label>
          <input
            type="date"
            className="border px-2 outline-none py-1 rounded"
            value={filters.startDate}
            onChange={(e) =>
              setFilters({ ...filters, startDate: e.target.value, page: 1 })
            }
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">End Date</label>
          <input
            type="date"
            className="border px-2 py-1 outline-none rounded"
            value={filters.endDate}
            onChange={(e) =>
              setFilters({ ...filters, endDate: e.target.value, page: 1 })
            }
          />
        </div>

        <button
          onClick={() => fetchLedgers()}
          className="flex outline-none items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700"
        >
          <Search size={16} /> Filter
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : (
        <div className="space-y-4">
          {ledgers.map((l) => (
            <div
              key={l._id}
              className="bg-white p-4 rounded-lg shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              {/* ORDER */}
              <div className="flex flex-col md:w-1/5">
                <span className="text-xs text-gray-500">Order</span>
                <span className="font-semibold">
                  {l.order?.orderNumber || "-"}
                </span>
                <span className="text-xs text-gray-400">
                  {l.order?.orderStatus}
                </span>
              </div>

              {/* BENEFICIARY */}
              <div className="flex flex-col md:w-1/5">
                <span className="text-xs text-gray-500">Beneficiary</span>
                <span className="font-medium">
                  {l.beneficiary?.name || "-"}
                </span>
                <span className="text-xs capitalize">{l.beneficiaryRole}</span>
              </div>

              {/* COMMISSION AMOUNT */}
              <div className="flex flex-col md:w-1/5">
                <span className="text-xs text-gray-500">Commission</span>
                <span className="font-bold">₹{l.commission?.amount || 0}</span>
                <span className="text-xs text-gray-400">
                  Rate: {l.commission?.rate}%
                </span>
              </div>

              {/* STATUS */}
              <div className="flex flex-col md:w-1/5">
                <span className="text-xs text-gray-500">Status</span>
                <span
                  className={`font-semibold capitalize ${
                    l.commission?.status === "pending"
                      ? "text-yellow-500"
                      : l.commission?.status === "confirmed"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {l.commission?.status}
                </span>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-wrap md:w-1/5 gap-2 justify-end">
                <button
                  onClick={() => setSelectedLedger(l)}
                  className="px-3 py-1 rounded border text-sm hover:bg-gray-100 transition"
                >
                  View
                </button>

                {l.commission?.status === "pending" && (
                  <button
                    onClick={() => handleAction(l._id, "approve")}
                    className="flex items-center gap-1 px-3 py-1 rounded bg-green-50 text-green-700 border border-green-200 text-sm hover:bg-green-100 transition"
                  >
                    Approve
                  </button>
                )}

                {l.commission?.status === "confirmed" && (
                  <button
                    onClick={() => handleAction(l._id, "reverse")}
                    className="flex items-center gap-1 px-3 py-1 rounded bg-red-50 text-red-700 border border-red-200 text-sm hover:bg-red-100 transition"
                  >
                    Reverse
                  </button>
                )}

                {!l.isDeleted && (
                  <button
                    onClick={() => handleSoftDelete(l._id)}
                    className="flex items-center gap-1 px-3 py-1 rounded bg-gray-50 text-gray-700 border border-gray-300 text-sm hover:bg-gray-100 transition"
                  >
                    Delete
                  </button>
                )}

                {l.isDeleted && (
                  <button
                    onClick={() => handleRestore(l._id)}
                    className="flex items-center gap-1 px-3 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200 text-sm hover:bg-blue-100 transition"
                  >
                    Restore
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center items-center gap-4 mt-4">
        <button
          disabled={filters.page === 1}
          onClick={() => handlePageChange(filters.page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {filters.page} / {totalPages}
        </span>
        <button
          disabled={filters.page === totalPages}
          onClick={() => handlePageChange(filters.page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {selectedLedger && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/70 p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl relative">
            {/* CLOSE */}
            <button
              onClick={() => setSelectedLedger(null)}
              className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-xl font-bold"
            >
              ✕
            </button>

            {/* HEADER */}
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold">Commission Details</h2>
              <p className="text-sm text-gray-500 mt-1">
                Order #{selectedLedger.order?.orderNumber}
              </p>
            </div>

            {/* BODY */}
            <div className="p-6 space-y-8">
              {/* SUMMARY CARDS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500">Commission Amount</p>
                  <p className="text-xl font-bold text-blue-700">
                    ₹{selectedLedger.commission?.amount}
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500">Commission Rate</p>
                  <p className="text-xl font-bold text-purple-700">
                    {selectedLedger.commission?.rate}%
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500">Order Total</p>
                  <p className="text-xl font-bold text-green-700">
                    ₹{selectedLedger.order?.grandTotal}
                  </p>
                </div>

                <div className="bg-gray-100 p-4 rounded-xl">
                  <p className="text-xs text-gray-500">Status</p>
                  <p
                    className={`text-lg font-bold capitalize ${
                      selectedLedger.commission?.status === "pending"
                        ? "text-yellow-600"
                        : selectedLedger.commission?.status === "confirmed"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {selectedLedger.commission?.status}
                  </p>
                </div>
              </div>

              {/* PEOPLE INFO */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-3">
                    {selectedLedger.beneficiaryRole.toUpperCase()}
                  </h3>
                  <p className="font-medium">
                    {selectedLedger.beneficiary?.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {selectedLedger.beneficiaryRole}
                  </p>
                  <p className="text-sm text-gray-500">
                    {selectedLedger.beneficiary?.email}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-3">Customer</h3>
                  <p className="font-medium">
                    {selectedLedger.sourceUser?.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {selectedLedger.sourceUser?.email}
                  </p>
                </div>
              </div>

              {/* ORDER ITEMS */}
              <div>
                <h3 className="font-semibold mb-3">Order Items</h3>
                <div className="border rounded-xl overflow-hidden text-sm">
                  <div className="grid grid-cols-5 bg-gray-100 px-4 py-2 font-medium">
                    <span className="col-span-2">Product</span>
                    <span>Qty</span>
                    <span>Unit</span>
                    <span>Total</span>
                  </div>

                  {selectedLedger.order?.items?.map((item) => (
                    <div
                      key={item._id}
                      className="grid grid-cols-5 px-4 py-2 border-t"
                    >
                      <span className="col-span-2">
                        {item.productName?.english}
                      </span>
                      <span>{item.quantity}</span>
                      <span>₹{item.unitPrice}</span>
                      <span className="font-medium">₹{item.totalPrice}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* META */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <p>
                  <span className="font-semibold">Transaction:</span>{" "}
                  {selectedLedger.commission?.transactionType}
                </p>
                <p>
                  <span className="font-semibold">Approved By:</span>{" "}
                  {selectedLedger.approvedBy?.name || "-"}
                </p>
                <p>
                  <span className="font-semibold">Created At:</span>{" "}
                  {new Date(selectedLedger.createdAt).toLocaleString()}
                </p>
                <p>
                  <span className="font-semibold">Remarks:</span>{" "}
                  {selectedLedger.remarks || "-"}
                </p>
              </div>
            </div>

            {/* FOOTER ACTIONS */}
            <div className="p-6 border-t flex flex-wrap gap-3 justify-end">
              {selectedLedger.commission?.status === "pending" && (
                <button
                  onClick={() => handleAction(selectedLedger._id, "approve")}
                  className="px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                >
                  Approve
                </button>
              )}

              {selectedLedger.commission?.status === "confirmed" && (
                <button
                  onClick={() => handleAction(selectedLedger._id, "reverse")}
                  className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                >
                  Reverse
                </button>
              )}

              <button
                onClick={() => setSelectedLedger(null)}
                className="px-5 py-2 rounded-lg border hover:bg-gray-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCommissionLedger;
