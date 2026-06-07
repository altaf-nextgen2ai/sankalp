import { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance";
import { toast } from "react-hot-toast";

const PAYMENT_STATUSES = ["PENDING", "SUCCESS", "FAILED"];
const PAYMENT_MODES = ["COD", "ONLINE"];

const PaymentPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);

  const [filters, setFilters] = useState({
    paymentStatus: "",
    paymentMode: "",
    startDate: "",
    endDate: "",
  });

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get("/payment/all-payments", {
        params: { page, limit, ...filters },
      });
      setPayments(data.payments);
      setTotal(data.totalRecords);
    } catch (err) {
      const message = err?.response?.data?.message
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [page, filters]);

  const openPaymentDetails = async (id) => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get(`/payment/admin/${id}`);
      setSelectedPayment(data.payment);
    } catch (err) {
      const message = err?.response?.data?.message
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  const updatePaymentStatus = async (id, newStatus) => {
    try {
      setLoading(true);
      await axiosInstance.patch(`/payment/status/${id}`, {
        paymentStatus: newStatus,
      });
      toast.success("Payment status updated");
      fetchPayments();
    } catch (err) {
      const message = err?.response?.data?.message || "Error updating status";
      console.log(message)
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const softDeletePayment = async (id) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(`/payment/soft-delete/${id}`);

      toast.success(data.message || "Payment soft-deleted");
      fetchPayments();
    } catch (error) {
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
      console.log(message)
    } finally {
      setLoading(false);
    }
  };

  const restorePayment = async (id) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(`/payment/restore/${id}`);

      toast.success(data.message || "Payment restored");
      fetchPayments();
    } catch (error) {
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Payments</h2>

      {/* ===================== FILTER BAR ===================== */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filters.paymentStatus}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, paymentStatus: e.target.value }))
          }
          className="border p-2 rounded"
        >
          <option value="">All Status</option>
          {PAYMENT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={filters.paymentMode}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, paymentMode: e.target.value }))
          }
          className="border p-2 rounded"
        >
          <option value="">All Modes</option>
          {PAYMENT_MODES.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={filters.startDate}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, startDate: e.target.value }))
          }
          className="border p-2 rounded"
        />

        <input
          type="date"
          value={filters.endDate}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, endDate: e.target.value }))
          }
          className="border p-2 rounded"
        />

        <button
          onClick={() => fetchPayments()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {/* ===================== PAYMENTS CARDS ===================== */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="flex flex-col gap-4">
          {payments.map((p) => (
            <div
              key={p._id}
              className="w-full bg-white rounded-lg border p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:shadow-md transition"
            >
              {/* PAYMENT INFO */}
              <div className="flex-1 md:w-[20%]">
                <p className="text-sm font-semibold">Payment ID</p>
                <p className="font-medium truncate">{p._id}</p>
                <p className="text-xs text-gray-500">
                  {new Date(p.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* ORDER INFO */}
              <div className="flex-1 md:w-[18%]">
                <p className="text-sm text-gray-500">Order</p>
                <p className="font-medium">{p.orderId?.orderNumber}</p>
                <p className="text-xs text-gray-500">
                  Status: {p.orderId?.orderStatus}
                </p>
              </div>

              {/* USER INFO */}
              <div className="flex-1 md:w-[18%]">
                <p className="text-sm text-gray-500">User</p>
                <p className="font-medium">{p.userId?.name}</p>
                <p className="text-xs text-gray-500">{p.userId?.phone}</p>
              </div>

              {/* AMOUNT */}
              <div className="flex-1 md:w-[15%] text-right">
                <p className="text-sm text-gray-500">Grand Total</p>
                <p className="text-lg font-bold">₹{p.grandTotal}</p>
              </div>

              <div className="flex-1 md:w-[25%] flex flex-wrap gap-2 justify-end items-center">
                <select
                  className="border rounded px-2 py-1 text-sm w-full md:w-auto"
                  value={p.paymentStatus}
                  onChange={(e) => updatePaymentStatus(p._id, e.target.value)}
                >
                  {PAYMENT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {/* VIEW */}
                <button
                  onClick={() => openPaymentDetails(p._id)}
                  className="h-9 px-4 rounded-md border border-gray-300
      text-sm font-medium text-gray-700
      hover:bg-gray-100 active:scale-[0.98]
      transition"
                >
                  View
                </button>

                {!p.isDeleted ? (
                  /* SOFT DELETE */
                  <button
                    onClick={() => softDeletePayment(p._id)}
                    className="h-9 px-4 rounded-md
        bg-red-50 text-red-600 border border-red-200
        text-sm font-medium
        hover:bg-red-100 active:scale-[0.98]
        transition"
                  >
                    Soft Delete
                  </button>
                ) : (
                  <button
                    onClick={() => restorePayment(p._id)}
                    className="h-9 px-4 rounded-md
        bg-green-50 text-green-700 border border-green-200
        text-sm font-medium
        hover:bg-green-100 active:scale-[0.98]
        transition"
                  >
                    Restore
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===================== PAGINATION ===================== */}
      <div className="flex gap-4 mt-6 justify-center items-center">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {page} / {Math.ceil(total / limit)}
        </span>
        <button
          disabled={page * limit >= total}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* ===================== PAYMENT DETAILS MODAL ===================== */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">
          <div className="bg-white w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-xl shadow-xl p-6">
            {/* HEADER */}
            <div className="flex justify-between items-center border-b pb-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Payment Details
              </h2>
              <button
                onClick={() => setSelectedPayment(null)}
                className="text-gray-500 hover:text-gray-800 transition text-2xl font-bold"
              >
                ✕
              </button>
            </div>

            {/* USER + ORDER INFO GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* USER INFO */}
              <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-700 mb-2">User Info</h3>
                <p>
                  <span className="font-medium">Name:</span>{" "}
                  {selectedPayment.userId?.name}
                </p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {selectedPayment.userId?.email}
                </p>
                <p>
                  <span className="font-medium">Phone:</span>{" "}
                  {selectedPayment.userId?.phone}
                </p>
                <p>
                  <span className="font-medium">Role:</span>{" "}
                  {selectedPayment.userId?.role}
                </p>
              </div>

              {/* ORDER INFO */}
              <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-700 mb-2">Order Info</h3>
                <p>
                  <span className="font-medium">Order Number:</span>{" "}
                  {selectedPayment.orderId?.orderNumber}
                </p>
                <p>
                  <span className="font-medium">Status:</span>
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${
                      selectedPayment.orderId?.orderStatus === "DELIVERED"
                        ? "bg-green-100 text-green-700"
                        : selectedPayment.orderId?.orderStatus === "CANCELLED"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {selectedPayment.orderId?.orderStatus}
                  </span>
                </p>
                <p>
                  <span className="font-medium">Total Amount:</span> ₹
                  {selectedPayment.orderId?.grandTotal}
                </p>
              </div>
            </div>

            {/* PAYMENT INFO */}
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm mb-6">
              <h3 className="font-semibold text-gray-700 mb-4">Payment Info</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <p>
                  <span className="font-medium">Amount:</span> ₹
                  {selectedPayment.amount}
                </p>
                <p>
                  <span className="font-medium">Discount:</span> ₹
                  {selectedPayment.discount}
                </p>
                <p>
                  <span className="font-medium">Grand Total:</span> ₹
                  {selectedPayment.grandTotal}
                </p>
                <p>
                  <span className="font-medium">Mode:</span>{" "}
                  {selectedPayment.paymentMode}
                </p>
                <p>
                  <span className="font-medium">Status:</span>
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${
                      selectedPayment.paymentStatus === "SUCCESS"
                        ? "bg-green-100 text-green-700"
                        : selectedPayment.paymentStatus === "FAILED"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {selectedPayment.paymentStatus}
                  </span>
                </p>
                <p>
                  <span className="font-medium">Transaction ID:</span>{" "}
                  {selectedPayment.transactionId || "-"}
                </p>
                <p>
                  <span className="font-medium">Payment Gateway:</span>{" "}
                  {selectedPayment.paymentGateway || "-"}
                </p>
                <p>
                  <span className="font-medium">Created At:</span>{" "}
                  {new Date(selectedPayment.createdAt).toLocaleString()}
                </p>
                <p>
                  <span className="font-medium">Updated At:</span>{" "}
                  {new Date(selectedPayment.updatedAt).toLocaleString()}
                </p>
                <p>
                  <span className="font-medium">Deleted:</span>{" "}
                  {selectedPayment.isDeleted ? "Yes" : "No"}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setSelectedPayment(null)}
                className="px-5 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium transition"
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

export default PaymentPage;
