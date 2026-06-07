import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

const AgentCommissionLedger = () => {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    status: "",
    startDate: "",
    endDate: "",
    minAmount: "",
    maxAmount: "",
  });

  const fetchLedger = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/commissionLedger/my-commission", {
        params: { ...filters, page, limit: 10 },
      });
      setData(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLedger();
  }, [page]);

  const fetchById = async (id) => {
    const res = await axiosInstance.get(`/commissionLedger/agent/${id}`);
    setSelected(res.data.commission);
  };

  const handleFilterChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto space-y-6">
      {/* HEADER */}
      <h2 className="text-2xl sm:text-3xl font-bold">Commission Ledger</h2>

      {/* FILTER BAR */}
      <div className="bg-white shadow rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <select name="status" onChange={handleFilterChange} className="input">
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="reversed">Reversed</option>
        </select>

        <input
          type="date"
          name="startDate"
          className="input"
          onChange={handleFilterChange}
        />
        <input
          type="date"
          name="endDate"
          className="input"
          onChange={handleFilterChange}
        />
        <input
          type="number"
          name="minAmount"
          placeholder="Min Commission"
          className="input"
          onChange={handleFilterChange}
        />
        <input
          type="number"
          name="maxAmount"
          placeholder="Max Commission"
          className="input"
          onChange={handleFilterChange}
        />

        <button
          onClick={() => {
            setPage(1);
            fetchLedger();
          }}
          className="bg-blue-600 text-white rounded-lg py-2 font-semibold hover:bg-blue-700"
        >
          Apply
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {loading && <div className="text-center py-10">Loading...</div>}

        {!loading && data.length === 0 && (
          <div className="text-center py-10 bg-white rounded-xl shadow">
            No commission records
          </div>
        )}

        {data.map((item) => (
          <div key={item._id} className="bg-white shadow rounded-xl p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 items-center">
              <div>
                <p className="text-xs text-gray-500">Order</p>
                <p className="font-semibold">{item.orderId?.orderNumber}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Source User</p>
                <p className="font-semibold">{item.sourceUserId?.name}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Order Amount</p>
                <p>₹{item.orderAmount}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Commission</p>
                <p className="font-bold text-green-600">
                  ₹{item.commissionAmount}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold
                  ${
                    item.status === "confirmed"
                      ? "bg-green-100 text-green-700"
                      : item.status === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p>{new Date(item.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="text-right">
                <button
                  onClick={() => fetchById(item._id)}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-black"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="btn"
        >
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="btn"
        >
          Next
        </button>
      </div>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 overflow-y-auto">
          <div className="bg-white w-[95%] max-w-2xl rounded-xl p-6 relative mt-10 mb-10">
            <h3 className="text-xl font-bold mb-4">Commission Details</h3>

            <div className="space-y-4 text-sm">
              {/* Order Details */}
              {selected.orderDetails && (
                <>
                  <p className="font-semibold">Order Details</p>
                  <p>
                    <b>Order Number:</b> {selected.orderDetails.orderNumber}
                  </p>
                  <p>
                    <b>Order Date:</b>{" "}
                    {new Date(selected.orderDetails.orderDate).toLocaleString()}
                  </p>
                  <p>
                    <b>Order Amount:</b> ₹{selected.orderDetails.orderAmount}
                  </p>
                  <p>
                    <b>Order Status:</b> {selected.orderDetails.orderStatus}
                  </p>

                  {/* Order Items */}
                  {selected.orderDetails.items &&
                    selected.orderDetails.items.length > 0 && (
                      <div className="mt-2">
                        <p className="font-semibold">Items:</p>
                        <div className="space-y-2">
                          {selected.orderDetails.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-4 p-2 border rounded-lg"
                            >
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-16 h-16 object-cover rounded-md"
                                />
                              )}
                              <div className="flex-1">
                                <p className="font-semibold">{item.name}</p>
                                {item.variant && (
                                  <p className="text-gray-500 text-xs">
                                    Variant: {item.variant}
                                  </p>
                                )}
                                <p>
                                  Qty: {item.quantity} | Price: ₹{item.price} |
                                  Total: ₹{item.totalPrice}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  <hr className="my-2" />
                </>
              )}

              {/* Commission Details */}
              <p className="font-semibold">Commission Details</p>
              <p>
                <b>Commission Amount:</b> ₹{selected.commissionAmount}
              </p>
              <p>
                <b>Commission Rate:</b> {selected.commissionRate}%
              </p>
              <p>
                <b>Status:</b> {selected.status}
              </p>

              <hr className="my-2" />

              {selected.sourceUser && (
                <>
                  <p className="font-semibold">Source User</p>
                  <p>
                    <b>Name:</b> {selected.sourceUser.name}
                  </p>
                  <p>
                    <b>Email:</b> {selected.sourceUser.email}
                  </p>
                  <p>
                    <b>Phone:</b> {selected.sourceUser.phone}
                  </p>
                  <hr className="my-2" />
                </>
              )}

              {/* Referral Info */}
              {selected.referral && (
                <>
                  <p className="font-semibold">Referral Info</p>
                  <p>
                    <b>Code:</b> {selected.referral.code}
                  </p>
                  <p>
                    <b>Level:</b> {selected.referral.level}
                  </p>
                </>
              )}
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-black"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentCommissionLedger;
