import React, { useEffect, useState } from "react";
import Select from "react-select";
import { toast } from "react-hot-toast";
import axiosInstance from "../utils/axiosInstance";

const STATUS_COLORS = {
  CREATED: "bg-gray-200 text-gray-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PACKED: "bg-indigo-100 text-indigo-800",
  OUT_FOR_DELIVERY: "bg-yellow-100 text-yellow-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  RETURN_REQUESTED: "bg-orange-100 text-orange-800",
  RETURNED: "bg-purple-100 text-purple-800",
};

const OrderStatusHistory = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    currentStatus: "",
    notes: "",
  });

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get(
          "/order/lightweight-all-order"
        );

        setOrders(
          data.orders.map((o) => ({
            value: o.orderId,
            label: `${o.orderNumber} • ${o.userName}`,
          }))
        );
      } catch (e) {
        console.log(e.response.data.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  const fetchHistory = async (orderId) => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get(
        `/orderStatusHistory/${orderId}`
      );
      setHistory(data.historyEntries || []);
    } catch (e) {
      console.log(e.response.data.message);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const createHistory = async () => {
    if (!selectedOrder) {
      return toast.error("Order selection is required");
    }

    if (!form.currentStatus) {
      return toast.error("Please select new status");
    }

    const lastEntry = history?.[0];
    const previousStatus = lastEntry?.currentStatus || "CREATED";

    if (previousStatus === form.currentStatus) {
      return toast.error("New status must be different from current status");
    }

    const payload = {
      orderId: selectedOrder.value,
      previousStatus,
      currentStatus: form.currentStatus,
      notes: form.notes?.trim() || undefined,
      metadata: {
        source: "ADMIN_PANEL",
        triggeredAt: new Date().toISOString(),
      },
    };

    try {
      setLoading(true);

      const { data } = await axiosInstance.post(
        "/orderStatusHistory/create",
        payload
      );

      if (data?.success) {
        toast.success("Order status updated successfully");

        setForm({
          currentStatus: "",
          notes: "",
        });

        await fetchHistory(selectedOrder.value);
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Unable to update order status";

      console.error("[createOrderStatusHistory]", message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const updateNotes = async (id, notes) => {
    if (!id) return toast.error("Invalid history ID");
    if (notes === undefined || notes === null)
      return toast.error("Notes cannot be empty");

    try {
      setLoading(true);
      const { data } = await axiosInstance.patch(
        `/orderStatusHistory/update/${id}`,
        { notes }
      );

      if (data?.success) {
        toast.success(data.message || "Notes updated successfully");
        if (selectedOrder?.value) {
          await fetchHistory(selectedOrder.value);
        }
      } else {
        throw new Error(data?.message || "Update failed");
      }
    } catch (error) {
      console.error("[updateNotes] Error:", error);
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Failed to update notes"
      );
    } finally {
      setLoading(false);
    }
  };

  const softDelete = async (id) => {
    if (!id) return toast.error("Invalid history ID");
    try {
      setLoading(true);
      const { data } = await axiosInstance.patch(`/orderStatusHistory/soft-delete/${id}`);
      if (data?.success) toast.success(data.message);
      fetchHistory(selectedOrder.value);
    } catch (e) {
      console.error("[softDelete]", e);
      toast.error(e.response?.data?.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- RESTORE ---------------- */
  const restore = async (id) => {
    if (!id) return toast.error("Invalid history ID");
    try {
      setLoading(true);
      const { data } = await axiosInstance.patch(`/orderStatusHistory/restore/${id}`);
      if (data?.success) toast.success(data.message);
      fetchHistory(selectedOrder.value);
    } catch (e) {
      console.error("[restore]", e);
      toast.error(e.response?.data?.message || "Restore failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* ---------------- HEADER ---------------- */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Order Status History
        </h2>

        <Select
          placeholder="Select Order"
          options={orders}
          value={selectedOrder}
          onChange={(val) => {
            setSelectedOrder(val);
            fetchHistory(val.value);
          }}
        />
      </div>

      {/* ---------------- CREATE FORM ---------------- */}
      {selectedOrder && (
        <div className="bg-white rounded-2xl shadow p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            className="border rounded-lg px-3 py-2"
            value={form.currentStatus}
            onChange={(e) =>
              setForm({ ...form, currentStatus: e.target.value })
            }
          >
            <option value="">Select Status</option>
            {Object.keys(STATUS_COLORS).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <input
            placeholder="Notes (optional)"
            className="border rounded-lg px-3 py-2 md:col-span-2"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />

          <button
            onClick={createHistory}
            className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700"
          >
            Update Status
          </button>
        </div>
      )}

      {/* ---------------- TIMELINE ---------------- */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-semibold text-lg mb-4">Timeline</h3>

        {loading ? (
          <p>Loading...</p>
        ) : history.length === 0 ? (
          <p className="text-gray-500">
            No status history available for this order
          </p>
        ) : (
          <div className="flex gap-6 overflow-x-auto pb-2">
            {history.map((h) => (
              <div
                key={h._id}
                className="min-w-[260px] border rounded-xl p-4 space-y-2 flex flex-col justify-between"
              >
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    STATUS_COLORS[h.currentStatus]
                  }`}
                >
                  {h.currentStatus}
                </span>

                <p className="text-sm text-gray-600">By: {h.changedBy?.name}</p>
                <p className="text-xs text-gray-400">
                  {new Date(h.createdAt).toLocaleString()}
                </p>

                <textarea
                  defaultValue={h.notes}
                  className="w-full border rounded p-2 text-sm"
                  onBlur={(e) => updateNotes(h._id, e.target.value)}
                />

                <div className="flex justify-between mt-2">
                  {!h.isDeleted ? (
                    <button
                      onClick={() => softDelete(h._id)}
                      className="text-red-600 text-sm font-semibold hover:underline"
                    >
                      Delete
                    </button>
                  ) : (
                    <button
                      onClick={() => restore(h._id)}
                      className="text-green-600 text-sm font-semibold hover:underline"
                    >
                      Restore
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderStatusHistory;
