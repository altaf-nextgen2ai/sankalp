import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { Loader } from "lucide-react";
import { useLocation } from "react-router-dom";

import Select from "react-select";

const monthOptions = [
  { value: "1", label: "Jan" },
  { value: "2", label: "Feb" },
  { value: "3", label: "Mar" },
  { value: "4", label: "Apr" },
  { value: "5", label: "May" },
  { value: "6", label: "Jun" },
  { value: "7", label: "Jul" },
  { value: "8", label: "Aug" },
  { value: "9", label: "Sep" },
  { value: "10", label: "Oct" },
  { value: "11", label: "Nov" },
  { value: "12", label: "Dec" },
];

const UserDetails = () => {
  const location = useLocation();
  const userId = location.state?.userId;
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    month: "",
    year: "",
    startDate: "",
    endDate: "",
  });
  const fetchUserDetails = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.month) params.append("month", filters.month);
      if (filters.year) params.append("year", filters.year);
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);

      const res = await axiosInstance.get(
        `/referral/details/${userId}?${params.toString()}`,
        { withCredentials: true }
      );

      if (res.data.success) setUserDetails(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, [userId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader className="animate-spin text-orange-500" size={50} />
      </div>
    );
  }

  if (!userDetails) return null;

  const { user, orders, summary } = userDetails;

  return (
    <div className="max-w-[1920px] mx-auto px-6 py-8">
      {/* User Info */}
      <section className="mb-6 p-6 bg-white rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{user.name}</h1>
        <p className="text-gray-500 mb-1">Email: {user.email}</p>
        <p className="text-gray-500 mb-1">Phone: {user.phone}</p>
        <p className="text-gray-500 mb-1">
          Referral Code: {user.referralCode || "N/A"}
        </p>
      </section>

      <section className="mb-6 p-6 bg-white rounded-2xl shadow-lg flex flex-wrap gap-4 justify-center">
        <div className="flex flex-col">
          <label className="text-sm text-gray-500 mb-1">Month</label>
          <Select
            options={monthOptions}
            value={monthOptions.find((opt) => opt.value === filters.month)}
            onChange={(selectedOption) =>
              setFilters((prev) => ({
                ...prev,
                month: selectedOption?.value || "",
              }))
            }
            className="w-48"
            placeholder="Select month"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-500 mb-1">Year</label>
          <input
            type="number"
            min="2020"
            max="2030"
            value={filters.year}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, year: e.target.value }))
            }
            className="p-2 border outline-none rounded-lg w-48"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-500 mb-1">Start Date</label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, startDate: e.target.value }))
            }
            className="p-2 border rounded-lg w-48"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-500 mb-1">End Date</label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, endDate: e.target.value }))
            }
            className="p-2 border rounded-lg w-48"
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              fetchUserDetails();
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Apply Filters
          </button>
        </div>
      </section>

      {/* Summary */}
      <section className="mb-6 p-6 bg-white rounded-2xl shadow-lg flex justify-between">
        <div>
          <p className="text-gray-500">Total Orders</p>
          <p className="text-xl font-bold">{summary.totalOrders}</p>
        </div>
        <div>
          <p className="text-gray-500">Total Order Amount</p>
          <p className="text-xl font-bold">₹ {summary.totalOrderAmount}</p>
        </div>
        <div>
          <p className="text-gray-500">Total Commission</p>
          <p className="text-xl font-bold">
            ₹ {summary.totalCommission.toFixed(2)}
          </p>
        </div>
      </section>

      {/* Orders */}
      <section className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.orderId}
            className="p-6 bg-white rounded-2xl shadow-lg flex flex-col gap-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">
                {order.orderNumber}
              </h2>
              <span className="text-sm text-gray-500">
                {new Date(order.orderDate).toLocaleString()}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 items-center bg-gray-50 p-3 rounded-lg"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex flex-col">
                    <p className="text-gray-800 font-semibold">{item.name}</p>
                    <p className="text-gray-500">Price: ₹ {item.price}</p>
                    <p className="text-gray-500">Quantity: {item.quantity}</p>
                    <p className="text-gray-500 font-medium">
                      Total: ₹ {item.totalPrice}
                    </p>
                    {item.variant && (
                      <p className="text-gray-400">Variant: {item.variant}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-4">
              <p className="text-gray-500">Status: {order.orderStatus}</p>
              <p className="text-gray-500">
                Commission: ₹ {order.commissionAmount}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default UserDetails;
