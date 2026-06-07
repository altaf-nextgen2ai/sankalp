import React, { useEffect, useState } from "react";
import Select from "react-select";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";

const CodOrderCollections = () => {
  const [orders, setOrders] = useState([]);
  const [collections, setCollections] = useState([]);
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(null);

  const [formData, setFormData] = useState({
    order: null,
    amountCollected: "",
    discountCollected: "",
    grandTotalCollected: "",
    notes: "",
  });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setOrdersError(null);

        const { data } = await axiosInstance.get(
          "/order/lightweight-all-order"
        );

        if (!data?.success || !Array.isArray(data.orders)) {
          throw new Error("Invalid orders response structure");
        }

        const normalizedOrders = data.orders.map((o) => ({
          value: o.orderId,
          label: `${o.orderNumber} • ${o.userName}`,
          userId: o.userId,
        }));

        setOrders(normalizedOrders);
      } catch (error) {
        const message = error?.response?.data?.message;
        console.error(message);

        setOrdersError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const fetchCollections = async () => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.get(
        "/codCollection/all-cod-collections"
      );

      if (!data?.success) {
        throw new Error("Collections API failed");
      }

      setCollections(Array.isArray(data.collections) ? data.collections : []);
    } catch (error) {
      const message = error?.response?.data?.message;
      console.error(message);

      setCollections([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSummary = async () => {
    try {
      const { data } = await axiosInstance.get(
        "/codCollection/collections-status-summary"
      );

      if (!data?.success) {
        throw new Error("Summary API failed");
      }

      setSummary(Array.isArray(data.summary) ? data.summary : []);
    } catch (error) {
      const message = error?.response?.data?.message;
      console.error(message);

      setSummary([]);
    }
  };

  useEffect(() => {
    fetchCollections();
    fetchSummary();
  }, []);

  const handleCreate = async () => {
    try {
      if (!formData.order?.value || !formData.order?.userId) {
        throw new Error("Please select a valid order");
      }

      const amountCollected = Number(formData.amountCollected);
      const discountCollected = Number(formData.discountCollected || 0);
      const grandTotalCollected = Number(formData.grandTotalCollected);

      if (
        Number.isNaN(amountCollected) ||
        Number.isNaN(discountCollected) ||
        Number.isNaN(grandTotalCollected)
      ) {
        throw new Error("Invalid amount values");
      }

      if (amountCollected < 0 || grandTotalCollected < 0) {
        throw new Error("Amounts cannot be negative");
      }

      setLoading(true);

      const payload = {
        orderId: formData.order.value,
        userId: formData.order.userId,
        amountCollected,
        discountCollected,
        grandTotalCollected,
        notes: formData.notes?.trim() || "",
      };

      const { data } = await axiosInstance.post(
        "/codCollection/create",
        payload
      );

      if (data.success) {
        toast.success(data.message);
        await Promise.all([fetchCollections(), fetchSummary()]);

        setFormData({
          order: null,
          amountCollected: "",
          discountCollected: "",
          grandTotalCollected: "",
          notes: "",
        });
      }
    } catch (error) {
      const message = error?.response?.data?.message;
      console.error(message);

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      if (!id || !status) {
        throw new Error("Invalid status update request");
      }

      setLoading(true);

      const { data } = await axiosInstance.patch(
        `/codCollection/status/${id}`,
        { status }
      );

      if (data?.success) {
        await Promise.all([fetchCollections(), fetchSummary()]);
        toast.success("Status updated successfully");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Unable to update status";

      console.error("[updateStatus]", message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const softDelete = async (id) => {
    try {
      if (!id) throw new Error("Invalid collection ID");

      if (!window.confirm("Are you sure you want to delete this collection?")) {
        return;
      }

      setLoading(true);

      const { data } = await axiosInstance.patch(
        `/codCollection/soft-delete/${id}`
      );

      if (data?.success) {
        await fetchCollections();
      }
    } catch (error) {
      const message = error?.response?.data?.message;

      console.error(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const restore = async (id) => {
    try {
      if (!id) throw new Error("Invalid collection ID");

      setLoading(true);

      const { data } = await axiosInstance.patch(
        `/codCollection/restore/${id}`
      );

      if (data?.success) {
        await fetchCollections();
      }
    } catch (error) {
      const message = error?.response?.data?.message;

      console.error(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* ================= SUMMARY BAR ================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {summary.length === 0 ? (
          <div className="col-span-4 text-gray-500 text-center">
            No COD data yet
          </div>
        ) : (
          summary.map((s) => (
            <div key={s.status} className="bg-white rounded-xl shadow p-4">
              <p className="text-sm text-gray-500">{s.status}</p>
              <p className="text-2xl font-bold">{s.count}</p>
              <p className="text-xs text-gray-400">
                ₹ {s.totalGrandTotalCollected}
              </p>
            </div>
          ))
        )}
      </div>

      {/* ================= CREATE FORM ================= */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800">
            Create COD Collection
          </h3>
          <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-medium">
            New Entry
          </span>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Order Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Order
            </label>
            <Select
              placeholder="Select Order (Order No • User)"
              options={orders}
              value={formData.order}
              onChange={(order) => setFormData({ ...formData, order })}
            />
          </div>

          {/* Amount Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount Collected
              </label>
              <input
                type="number"
                placeholder="₹ Amount"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.amountCollected}
                onChange={(e) =>
                  setFormData({ ...formData, amountCollected: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Discount
              </label>
              <input
                type="number"
                placeholder="₹ Discount"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.discountCollected}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    discountCollected: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Grand Total
              </label>
              <input
                type="number"
                placeholder="₹ Grand Total"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.grandTotalCollected}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    grandTotalCollected: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              rows={3}
              placeholder="Optional notes about this collection"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>

          {/* Action */}
          <div className="flex justify-end">
            <button
              onClick={handleCreate}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg shadow transition"
            >
              Create Collection
            </button>
          </div>
        </div>
      </div>

      {/* ================= COLLECTION LIST ================= */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Loading COD collections...
          </div>
        ) : collections.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-xl border border-dashed">
            <p className="text-gray-500 font-medium">
              No COD collections found
            </p>
            <p className="text-sm text-gray-400">
              Create a new collection to see it here
            </p>
          </div>
        ) : (
          collections.map((c) => (
            <div
              key={c._id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-4
                   flex flex-col md:flex-row md:items-center md:justify-between gap-4
                   hover:shadow-md transition"
            >
              {/* LEFT INFO */}
              <div className="flex items-start gap-6">
                <div>
                  <p className="text-sm text-gray-500">Order</p>
                  <p className="font-semibold text-gray-800">
                    {c.orderId?.orderNumber || "-"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">User</p>
                  <p className="font-medium text-gray-700">
                    {c.userId?.name || "-"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Grand Total</p>
                  <p className="font-semibold text-gray-900">
                    ₹ {c.grandTotalCollected}
                  </p>
                </div>
              </div>

              {/* RIGHT ACTIONS */}
              <div className="flex items-center gap-4">
                {/* Status */}
                <select
                  value={c.collectionStatus}
                  onChange={(e) => updateStatus(c._id, e.target.value)}
                  className={`px-3 py-1.5 rounded-full text-sm font-semibold border focus:outline-none
              ${
                c.collectionStatus === "PENDING"
                  ? "bg-yellow-50 text-yellow-800 border-yellow-200"
                  : c.collectionStatus === "COLLECTED"
                  ? "bg-blue-50 text-blue-800 border-blue-200"
                  : c.collectionStatus === "REMITTED"
                  ? "bg-green-50 text-green-800 border-green-200"
                  : "bg-red-50 text-red-800 border-red-200"
              }
            `}
                >
                  <option value="PENDING">PENDING</option>
                  <option value="COLLECTED">COLLECTED</option>
                  <option value="REMITTED">REMITTED</option>
                  <option value="FAILED">FAILED</option>
                </select>

                {/* Delete / Restore */}
                {!c.isDeleted ? (
                  <button
                    onClick={() => softDelete(c._id)}
                    className="text-sm font-medium text-red-600 hover:text-red-700"
                  >
                    Delete
                  </button>
                ) : (
                  <button
                    onClick={() => restore(c._id)}
                    className="text-sm font-medium text-green-600 hover:text-green-700"
                  >
                    Restore
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CodOrderCollections;
