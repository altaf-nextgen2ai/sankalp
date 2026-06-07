import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

const AgentBilling = () => {
  const [summary, setSummary] = useState({});
  const [bills, setBills] = useState([]);
  const [selectedBilling, setSelectedBilling] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    status: "",
    startDate: "",
    endDate: "",
  });

  const [agentId, setAgentId] = useState("");

  const fetchSummary = async () => {
    try {
      const res = await axiosInstance.get("/billing/summary");
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
    }
  };

  // ---------- FETCH MY BILLINGS ----------
  const fetchMyBillings = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 20,
        ...filters,
      };
      const res = await axiosInstance.get("/billing/my-billing", { params });
      setBills(res.data.bills);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ---------- FETCH BILLING BY ID ----------
  const fetchBillingById = async (id) => {
    if (!id) return;
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/billing/agent/${id}`);
      setSelectedBilling(res.data.billing);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ---------- EFFECT ----------
  useEffect(() => {
    fetchSummary();
    fetchMyBillings();
  }, [page, filters]);

  // ---------- HANDLERS ----------
  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(1);
  };

  const handlePrevPage = () => setPage((p) => Math.max(p - 1, 1));
  const handleNextPage = () => setPage((p) => Math.min(p + 1, totalPages));

  const handleFetchAgent = () => {
    fetchBillingById(agentId);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-3xl font-bold mb-6">Agent Billing</h1>

      {/* ----- SUMMARY ----- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-screen-2xl mx-auto">
        {["pending", "paid", "refunded"].map((status) => {
          // Colors mapping
          const bgColor =
            status === "paid"
              ? "bg-green-50"
              : status === "refunded"
              ? "bg-red-50"
              : "bg-yellow-50";

          const borderColor =
            status === "paid"
              ? "border-green-300"
              : status === "refunded"
              ? "border-red-300"
              : "border-yellow-300";

          return (
            <div
              key={status}
              className={`bg-white ${bgColor} border ${borderColor} shadow-md hover:shadow-xl transition rounded-2xl p-6 flex flex-col items-center justify-between`}
            >
              <h3 className="text-2xl font-bold capitalize text-gray-800 mb-4">
                {status}
              </h3>

              <div className="space-y-2 text-gray-700 text-sm">
                <p>
                  <span className="font-semibold">Total Bills:</span>{" "}
                  {summary[status]?.totalBills || 0}
                </p>
                <p>
                  <span className="font-semibold">Total Sub Total:</span> ₹{" "}
                  {summary[status]?.totalSubTotal?.toLocaleString() || 0}
                </p>
                <p>
                  <span className="font-semibold">Total Grand Total:</span> ₹{" "}
                  {summary[status]?.totalGrandTotal?.toLocaleString() || 0}
                </p>
              </div>

              <div className="mt-4 w-full h-1 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className={`h-1 rounded-full ${
                    status === "paid"
                      ? "bg-green-500"
                      : status === "refunded"
                      ? "bg-red-500"
                      : "bg-yellow-500"
                  }`}
                  style={{
                    width: `${
                      ((summary[status]?.totalGrandTotal || 0) /
                        Math.max(
                          summary["pending"]?.totalGrandTotal || 0,
                          summary["paid"]?.totalGrandTotal || 0,
                          summary["refunded"]?.totalGrandTotal || 0,
                          1
                        )) *
                      100
                    }%`,
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ----- FILTERS ----- */}
      <div className="bg-white p-4 rounded-xl shadow-md mb-6 flex flex-wrap gap-4 items-end">
        <div className="flex flex-col">
          <label>Status</label>
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="border rounded-md px-3 py-2"
          >
            <option value="">All</option>
            <option value="draft">Draft</option>
            <option value="finalized">Finalized</option>
            <option value="approved">Approved</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label>Start Date</label>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleFilterChange}
            className="border rounded-md px-3 py-2"
          />
        </div>
        <div className="flex flex-col">
          <label>End Date</label>
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleFilterChange}
            className="border rounded-md px-3 py-2"
          />
        </div>

        <div className="flex flex-col">
          {/* <label>Agent ID</label>
          <input
            type="text"
            placeholder="Enter Billing ID"
            value={agentId}
            onChange={(e) => setAgentId(e.target.value)}
            className="border rounded-md px-3 py-2"
          /> */}
          <button
            onClick={handleFetchAgent}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md"
          >
            Fetch Billing
          </button>
        </div>
      </div>

      {/* ----- BILLING TABLE ----- */}
      {!selectedBilling ? (
        <div className="space-y-6 w-full max-w-screen-2xl mx-auto">
          {loading ? (
            <div className="bg-white rounded-xl shadow p-6 text-center text-gray-600">
              Loading...
            </div>
          ) : bills.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-6 text-center text-gray-600">
              No records found.
            </div>
          ) : (
            bills.map((bill) => (
              <div
                key={bill._id}
                onClick={() => setSelectedBilling(bill)}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition cursor-pointer p-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 items-center">
                  {/* BILL INFO */}
                  <div className="lg:col-span-2">
                    <p className="text-xs text-gray-500">Bill Number</p>
                    <p className="font-semibold">{bill.billNumber}</p>
                    <p className="text-xs text-gray-500 mt-1">Billing ID</p>
                    <p className="text-xs font-mono break-all">{bill._id}</p>
                  </div>

                  {/* CUSTOMER */}
                  <div>
                    <p className="text-xs text-gray-500">Customer</p>
                    <p className="font-medium">{bill.customer?.name}</p>
                    <p className="text-xs text-gray-500">
                      {bill.customer?.phone}
                    </p>
                  </div>

                  {/* PAYMENT STATUS */}
                  <div>
                    <p className="text-xs text-gray-500">Payment Status</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize
                ${
                  bill.paymentStatus === "paid"
                    ? "bg-green-100 text-green-700"
                    : bill.paymentStatus === "pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
                    >
                      {bill.paymentStatus}
                    </span>
                  </div>

                  {/* GRAND TOTAL */}
                  <div>
                    <p className="text-xs text-gray-500">Grand Total</p>
                    <p className="text-lg font-bold text-indigo-600">
                      ₹ {bill.grandTotal.toLocaleString()}
                    </p>
                  </div>

                  {/* ROLE */}
                  <div>
                    <p className="text-xs text-gray-500">Beneficiary Role</p>
                    <p className="capitalize font-medium">
                      {bill.beneficiaryRole}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md p-8 space-y-8 w-full max-w-screen-2xl mx-auto">
          {/* HEADER */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">Billing Details</h2>
              <p className="text-sm text-gray-500">
                Bill Number: {selectedBilling.billNumber}
              </p>
              <p className="text-xs text-gray-400 break-all">
                {selectedBilling._id}
              </p>
            </div>

            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold capitalize
      ${
        selectedBilling.paymentStatus === "paid"
          ? "bg-green-100 text-green-700"
          : selectedBilling.paymentStatus === "pending"
          ? "bg-yellow-100 text-yellow-700"
          : "bg-red-100 text-red-700"
      }`}
            >
              {selectedBilling.paymentStatus}
            </span>
          </div>

          {/* CUSTOMER */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Customer Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 p-4 rounded-lg">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p>{selectedBilling.customer?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p>{selectedBilling.customer?.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="text-sm">{selectedBilling.customer?.address}</p>
              </div>
            </div>
          </div>

          {/* ITEMS */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Items</h3>
            <div className="border rounded-lg overflow-hidden text-sm">
              <div className="grid grid-cols-4 bg-gray-100 px-4 py-2 font-medium">
                <span>Product</span>
                <span>Qty</span>
                <span>Unit Price</span>
                <span>Total</span>
              </div>

              {selectedBilling.items.map((item) => (
                <div
                  key={item._id}
                  className="grid grid-cols-4 px-4 py-2 border-t"
                >
                  <span>{item.productName}</span>
                  <span>{item.quantity}</span>
                  <span>₹ {item.unitPrice}</span>
                  <span className="font-medium">₹ {item.totalPrice}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AMOUNTS */}
          {/* AMOUNTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Sub Total</p>
              <p className="text-lg font-semibold">
                ₹ {selectedBilling.subTotal.toLocaleString()}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Discount</p>
              <p className="text-lg font-semibold text-red-600">
                − ₹ {selectedBilling.discount.toLocaleString()}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Tax</p>
              <p className="text-lg font-semibold">
                ₹ {selectedBilling.taxAmount.toLocaleString()}
              </p>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
              <p className="text-sm text-indigo-600 font-medium">Grand Total</p>
              <p className="text-2xl font-bold text-indigo-700">
                ₹ {selectedBilling.grandTotal.toLocaleString()}
              </p>
            </div>
          </div>

          {/* META */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-500">Payment Mode</p>
              <p className="capitalize">{selectedBilling.paymentMode}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Created At</p>
              <p>{new Date(selectedBilling.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Remarks</p>
              <p>{selectedBilling.remarks || "-"}</p>
            </div>
          </div>

          {/* COMMISSION */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Commission Ledgers</h3>
            {selectedBilling.commissionLedgerIds.length === 0 ? (
              <p className="text-gray-500">No commission generated yet.</p>
            ) : (
              <ul className="list-disc ml-5">
                {selectedBilling.commissionLedgerIds.map((id) => (
                  <li key={id} className="font-mono text-sm">
                    {id}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* BACK */}
          <button
            onClick={() => setSelectedBilling(null)}
            className="px-6 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
          >
            ← Back
          </button>
        </div>
      )}

      {/* ----- PAGINATION ----- */}
      {!selectedBilling && (
        <div className="flex justify-between mt-4">
          <button
            onClick={handlePrevPage}
            disabled={page === 1}
            className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-300"
          >
            Previous
          </button>
          <span className="self-center">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={page === totalPages}
            className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AgentBilling;
