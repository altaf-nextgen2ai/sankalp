import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get("/order/my-order");

        if (data.success) {
          setOrders(data.orders);
        } else {
          toast.error(data.message || "Failed to fetch orders");
        }
      } catch (error) {
        console.error(
          error?.response?.data?.message || "Failed to fetch orders",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "text-green-600 bg-green-100";
      case "Shipped":
        return "text-blue-600 bg-blue-100";
      case "Processing":
        return "text-yellow-600 bg-yellow-100";
      case "Cancelled":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] py-16 px-4 sm:px-6 lg:px-16 pt-28 transition-all duration-300">
      <div className="max-w-6xl mx-auto">
        {/* 🏛️ ELITE EDITORIAL HEADER */}
        <div className="border-b border-stone-200/60 pb-6 mb-12 text-left space-y-1">
          <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700 uppercase block">
            Purchase Ledger
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 tracking-wide">
            Your Order History
          </h1>
        </div>

        {loading ? (
          /* ⏳ LUXURY MINIMAL SKELETON LOADER */
          <div className="text-center py-28 bg-[#FCFBF7] border border-stone-200/40 rounded-[2rem] flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-stone-900 border-t-transparent"></div>
            <span className="text-xs font-medium text-stone-400 tracking-widest uppercase">
              Retrieving Archives...
            </span>
          </div>
        ) : orders.length === 0 ? (
          /* 📭 EMPTY STATE LEDGER */
          <div className="text-center py-24 border border-dashed border-stone-200 rounded-[2.5rem] bg-[#FCFBF7] max-w-2xl mx-auto px-6">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                />
              </svg>
            </div>
            <h2 className="text-lg font-serif font-bold text-stone-800 uppercase tracking-widest mb-2">
              No Orders Yet
            </h2>
            <p className="text-xs text-stone-400 font-medium tracking-wide max-w-sm mx-auto mb-8 leading-relaxed">
              Your curation history is currently vacant. Begin exploring our
              collections to register your first luxury procurement.
            </p>
            <Link
              to="/products"
              className="inline-flex bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] text-xs font-bold tracking-widest uppercase py-4 px-8 rounded-xl transition-colors duration-300 shadow-sm hover:shadow-md"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          /* 📦 PREMIUM ORDERS GRID STACK */
          <div className="space-y-12">
            {orders.map((order) => {
              {
                /* 🔥 DYNAMIC FRONTEND SUM-BYPASS: Delivery charges ko calculate hi nahi hone de rahe yahan */
              }
              const actualProductTotal = order.items.reduce(
                (sum, item) => sum + (item.totalPrice || 0),
                0,
              );

              return (
                <div
                  key={order._id}
                  className="group bg-[#FCFBF7] border border-stone-200/50 rounded-[2rem] p-6 sm:p-8 hover:bg-white hover:shadow-[0_40px_80px_rgba(44,42,38,0.04)] hover:border-stone-300/80 transition-all duration-500 text-left"
                >
                  {/* 💳 CARD BLOCK HEADER CONTAINER */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-stone-200/60 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-wider text-stone-400 uppercase">
                        Invoice Identifier
                      </span>
                      <h2 className="text-xl font-serif font-bold text-stone-900 tracking-wide">
                        Order #{order.orderNumber}
                      </h2>
                      <p className="text-xs text-stone-400 font-medium">
                        Manifested on{" "}
                        {new Date(order.createdAt).toLocaleDateString(
                          undefined,
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </p>
                    </div>

                    <div className="flex flex-row md:flex-col justify-between md:justify-end items-center md:items-end w-full md:w-auto gap-2 pt-4 md:pt-0 border-t md:border-none border-stone-100">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[9px] border shadow-sm ${getStatusColor(order.orderStatus)}`}
                      >
                        {order.orderStatus}
                      </span>
                      {/* ✨ FIXED PRICE: Ab yahan wahi value dikhegi jo actual items ka total hai */}
                      <p className="text-xl font-serif font-black text-stone-900 md:mt-1">
                        ₹{actualProductTotal.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* 🏢 MIDDLE GRID METRICS: ADDRESS & DISPATCH */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 my-8">
                    {/* SHIPPING ADRESS LEDGER CARD */}
                    <div className="lg:col-span-1 bg-[#FAF9F5] group-hover:bg-[#FCFBF7] border border-stone-200/40 rounded-2xl p-5 transition-colors duration-500 space-y-3">
                      <h3 className="text-[11px] font-bold tracking-widest text-stone-400 uppercase border-b border-stone-200/40 pb-1.5">
                        Shipping Destination
                      </h3>
                      <div className="text-[13px] text-stone-800 space-y-1 font-medium leading-relaxed">
                        <p className="font-bold text-stone-900">
                          {order.shippingAddressSnapshot.name}
                        </p>
                        <p className="text-xs text-stone-400 font-mono">
                          {order.shippingAddressSnapshot.phone}
                        </p>
                        <p className="text-stone-600">
                          {order.shippingAddressSnapshot.addressLine1}
                          {order.shippingAddressSnapshot.addressLine2
                            ? `, ${order.shippingAddressSnapshot.addressLine2}`
                            : ""}
                        </p>
                        <p className="text-stone-600">
                          {order.shippingAddressSnapshot.city},{" "}
                          {order.shippingAddressSnapshot.state}
                        </p>
                        <p className="text-stone-900 font-semibold">
                          {order.shippingAddressSnapshot.country} -{" "}
                          {order.shippingAddressSnapshot.pinCode}
                        </p>
                        {order.shippingAddressSnapshot.landmark && (
                          <p className="text-xs text-amber-800 bg-amber-50 inline-block px-2 py-0.5 rounded-md mt-1">
                            Ref: {order.shippingAddressSnapshot.landmark}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* LINE ITEMS PROCUREMENT RENDER SECTION */}
                    <div className="lg:col-span-2 space-y-4">
                      <h3 className="text-[11px] font-bold tracking-widest text-stone-400 uppercase">
                        Consolidated Line Items
                      </h3>

                      <div className="space-y-3 max-h-[240px] overflow-y-auto pr-2 custom-scrollbar">
                        {order.items.map((item) => (
                          <div
                            key={item._id}
                            className="flex items-center justify-between border border-stone-200/30 bg-white rounded-xl p-3 shadow-sm hover:border-stone-300 transition-colors duration-300"
                          >
                            <div className="flex items-center space-x-4">
                              <div className="w-14 h-14 bg-stone-100 rounded-lg flex items-center justify-center overflow-hidden border border-stone-200/20 shrink-0">
                                {item.media && item.media.length > 0 ? (
                                  <img
                                    src={item.media[0].secure_url || ""}
                                    alt={item.productName.english}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span className="text-[9px] text-stone-400 font-bold uppercase">
                                    No Photo
                                  </span>
                                )}
                              </div>

                              <div className="text-left space-y-0.5">
                                <p className="text-sm font-serif font-bold text-stone-900 tracking-wide line-clamp-1">
                                  {item.productName.english}
                                </p>
                                <p className="text-[11px] text-stone-400 font-medium">
                                  Qty:{" "}
                                  <span className="text-stone-800 font-bold">
                                    {item.quantity}
                                  </span>{" "}
                                  | Rate: ₹{item.unitPrice.toLocaleString()}
                                </p>
                              </div>
                            </div>

                            <div className="text-right space-y-0.5 pl-4 shrink-0">
                              <p className="text-xs font-mono text-stone-400 line-through">
                                ₹
                                {(
                                  item.unitPrice * item.quantity
                                ).toLocaleString()}
                              </p>
                              <p className="text-sm font-serif font-black text-stone-900">
                                ₹{item.totalPrice.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 🛠️ TRANSACTION CARD UTILITY ACTION ENGINE BUTTONS */}
                  <div className="flex items-center justify-end pt-5 border-t border-stone-200/60 gap-4">
                    <button className="text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200/70 text-[10px] font-bold tracking-widest uppercase py-3 px-6 rounded-xl transition-colors duration-300 cursor-pointer">
                      View Ledger Details
                    </button>
                    <button className="bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] text-[10px] font-bold tracking-widest uppercase py-3 px-6 rounded-xl transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md">
                      Reorder Artifacts
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
