import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";

const ORDER_STATUSES = [
  "CREATED",
  "CONFIRMED",
  "PACKED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "RETURN_REQUESTED",
  "RETURNED",
];

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);

  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");

  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get("/order/all-order", {
        params: { page, limit, status, search },
      });
      setOrders(data.orders);
      setTotal(data.total);
    } catch (error) {
      const message = error?.response?.data?.message;
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [page, status]);

  const openOrderDetails = async (id) => {
    try {
      const { data } = await axiosInstance.get(`/order/admin/${id}`);
      if (data.success) {
        setSelectedOrder(data.order);
      }
    } catch (error) {
      const message = error?.response?.data?.message;
      console.error(message);
    }
  };

  const updateStatus = async (id, newStatus) => {
    if (!newStatus) return;

    try {
      setLoading(true);

      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, orderStatus: newStatus } : o))
      );

      await axiosInstance.patch(`/order/status/${id}`, { status: newStatus });

      toast.success(`Order status updated to "${newStatus}"`);
    } catch (error) {
      console.error(error);
      const message =
        error?.response?.data?.message || "Failed to update status";

      toast.error(message);

      fetchOrders();
    } finally {
      setLoading(false);
    }
  };

  const softDelete = async (id) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(`/order/soft-delete/${id}`);

      if (data.success) {
        toast.success(data.message);
        await fetchOrders();
      }
    } catch (error) {
      const message = error?.response?.data?.message;
      console.error(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const restoreOrder = async (id) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(`/order/restore/${id}`);

      if (data.success) {
        toast.success(data.message);
        await fetchOrders();
      }
    } catch (error) {
      const message = error?.response?.data?.message;
      console.error(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const hardDelete = async (id) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.delete(`/order/hard-delete/${id}`);

      if (data.success) {
        toast.success(data.message);
        await fetchOrders();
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
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Admin Orders</h2>

      {/* FILTERS */}
      <div className="flex gap-3 mb-4">
        <input
          className="border p-2"
          placeholder="Search Order Number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <button className="border px-4" onClick={fetchOrders}>
          Search
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="flex flex-col gap-3">
          {/* HEADER ROW */}
          <div className="hidden md:flex w-full px-6 py-2 items-center text-xs font-semibold text-gray-500 uppercase">
            <div className="w-[20%]">Order</div>
            <div className="w-[18%]">User</div>
            <div className="w-[22%]">Status</div>
            <div className="w-[15%] text-right">Amount</div>
            <div className="w-[25%] text-right">Actions</div>
          </div>

          {/* DATA ROWS */}
          {orders.map((o) => (
            <div
              key={o._id}
              className="w-full bg-white rounded-lg border p-4 flex flex-col md:flex-row gap-3 md:items-center hover:shadow-sm transition"
            >
              {/* ORDER */}
              <div className="flex-1 md:w-[20%]">
                <p className="font-semibold">{o.orderNumber}</p>
                <p className="text-xs text-gray-500">
                  {new Date(o.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* USER */}
              <div className="flex-1 md:w-[18%]">
                <p className="font-medium">{o.userId?.name}</p>
                <p className="text-xs text-gray-500">{o.userId?.phone}</p>
              </div>

              {/* STATUS */}
              <div className="flex-1 md:w-[22%] flex flex-col gap-1">
                <span className="text-xs text-gray-500">Order Status</span>
                <select
                  className="border rounded px-2 py-1 text-sm w-full md:w-[90%]"
                  value={o.orderStatus}
                  onChange={(e) => updateStatus(o._id, e.target.value)}
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* AMOUNT */}
              <div className="flex-1 md:w-[15%] text-right">
                <p className="text-xs text-gray-500">Grand Total</p>
                <p className="text-lg font-bold">₹{o.grandTotal}</p>
              </div>

              {/* ACTIONS */}
              <div className="flex-1 md:w-[25%] flex flex-wrap gap-2 justify-end items-center">
                <button
                  onClick={() => openOrderDetails(o._id)}
                  className="h-9 px-4 rounded-md border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-100 active:scale-[0.98] transition"
                >
                  View
                </button>

                {!o.isDeleted ? (
                  <button
                    onClick={() => softDelete(o._id)}
                    className="h-9 px-4 rounded-md bg-red-50 text-red-600 border border-red-200 text-sm font-medium hover:bg-red-100 active:scale-[0.98] transition"
                  >
                    Soft Delete
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => restoreOrder(o._id)}
                      className="h-9 px-4 rounded-md bg-green-50 text-green-700 border border-green-200 text-sm font-medium hover:bg-green-100 active:scale-[0.98] transition"
                    >
                      Restore
                    </button>

                    <button
                      onClick={() => hardDelete(o._id)}
                      className="h-9 px-4 rounded-md bg-red-600 text-white text-sm font-semibold hover:bg-red-700 active:scale-[0.97] transition shadow-sm"
                    >
                      Hard Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div className="mt-6 flex items-center justify-between">
        {/* PAGE INFO */}
        <p className="text-sm text-gray-600">
          Page <span className="font-medium">{page}</span> of{" "}
          <span className="font-medium">
            {Math.max(1, Math.ceil(total / limit))}
          </span>
        </p>

        {/* CONTROLS */}
        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className={`h-9 px-4 rounded-md border text-sm font-medium transition
        ${
          page === 1
            ? "cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 active:scale-[0.98]"
        }`}
          >
            ← Prev
          </button>

          <div className="min-w-[48px] text-center text-sm font-semibold text-gray-700">
            {page}
          </div>

          <button
            disabled={page * limit >= total}
            onClick={() => setPage(page + 1)}
            className={`h-9 px-4 rounded-md border text-sm font-medium transition
        ${
          page * limit >= total
            ? "cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 active:scale-[0.98]"
        }`}
          >
            Next →
          </button>
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
          <div className="bg-gray-50 w-[96%] max-w-7xl max-h-[92vh] overflow-hidden rounded-xl shadow-2xl flex flex-col">
            <div className="px-6 py-4 bg-white border-b flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Order #{selectedOrder.orderNumber}
                </h2>
                <p className="text-sm text-gray-500">
                  Created {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="h-9 w-9 rounded-md border flex items-center justify-center hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-white border rounded-lg p-4">
                  <p className="text-xs text-gray-500">Payment Mode</p>
                  <p className="font-semibold">{selectedOrder.paymentMode}</p>
                </div>

                <div className="bg-white border rounded-lg p-4">
                  <p className="text-xs text-gray-500">Payment Status</p>
                  <p className="font-semibold">{selectedOrder.paymentStatus}</p>
                </div>

                <div className="bg-white border rounded-lg p-4">
                  <p className="text-xs text-gray-500">Order Status</p>
                  <p className="font-semibold">{selectedOrder.orderStatus}</p>
                </div>

                <div className="bg-white border rounded-lg p-4">
                  <p className="text-xs text-gray-500">Grand Total</p>
                  <p className="font-bold text-lg">
                    ₹{selectedOrder.grandTotal}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white border rounded-lg p-5">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">
                    User Information
                  </h3>

                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-gray-500">Name:</span>{" "}
                      {selectedOrder.userId?.name}
                    </p>
                    <p>
                      <span className="text-gray-500">Email:</span>{" "}
                      {selectedOrder.userId?.email}
                    </p>
                    <p>
                      <span className="text-gray-500">Phone:</span>{" "}
                      {selectedOrder.userId?.phone}
                    </p>
                    <p>
                      <span className="text-gray-500">Role:</span>{" "}
                      {selectedOrder.userId?.role}
                    </p>
                  </div>
                </div>

                <div className="bg-white border rounded-lg p-5 col-span-2">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">
                    Shipping Address
                  </h3>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <p>
                      <span className="text-gray-500">Name:</span>{" "}
                      {selectedOrder.shippingAddressSnapshot?.name}
                    </p>
                    <p>
                      <span className="text-gray-500">Phone:</span>{" "}
                      {selectedOrder.shippingAddressSnapshot?.phone}
                    </p>
                    <p className="col-span-2">
                      {selectedOrder.shippingAddressSnapshot?.addressLine1},{" "}
                      {selectedOrder.shippingAddressSnapshot?.addressLine2}
                    </p>
                    <p>
                      {selectedOrder.shippingAddressSnapshot?.city},{" "}
                      {selectedOrder.shippingAddressSnapshot?.state}
                    </p>
                    <p>{selectedOrder.shippingAddressSnapshot?.pinCode}</p>
                    <p>
                      <span className="text-gray-500">Country:</span>{" "}
                      {selectedOrder.shippingAddressSnapshot?.country}
                    </p>
                    <p>
                      <span className="text-gray-500">Landmark:</span>{" "}
                      {selectedOrder.shippingAddressSnapshot?.landmark}
                    </p>
                    <p>
                      <span className="text-gray-500">Type:</span>{" "}
                      {selectedOrder.shippingAddressSnapshot?.type}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-lg">
                <div className="px-5 py-4 border-b">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Order Items
                  </h3>
                </div>

                <div className="divide-y">
                  {selectedOrder.items.map((item) => (
                    <div key={item._id} className="p-5 flex gap-6">
                      <div className="flex gap-2">
                        {item.media?.map((img) => (
                          <img
                            key={img._id}
                            src={img.secure_url}
                            alt="product"
                            className="w-20 h-20 rounded-md border object-cover"
                          />
                        ))}
                      </div>

                      <div className="flex-1">
                        <p className="font-semibold">
                          {item.productName?.english}
                        </p>
                        <div className="grid grid-cols-3 gap-3 text-sm mt-2 text-gray-700">
                          <p>Qty: {item.quantity}</p>
                          <p>Unit: ₹{item.unitPrice}</p>
                          <p>Discount: ₹{item.discountPrice}</p>
                          <p>Final: ₹{item.finalPrice}</p>
                          <p className="font-semibold col-span-3">
                            Total: ₹{item.totalPrice}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border rounded-lg p-5 text-sm text-gray-600">
                <p>
                  Updated: {new Date(selectedOrder.updatedAt).toLocaleString()}
                </p>
                <p>Deleted: {selectedOrder.isDeleted ? "Yes" : "No"}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Order;
