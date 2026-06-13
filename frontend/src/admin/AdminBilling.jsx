import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axiosInstance from "../utils/axiosInstance";
import Select from "react-select";
import { useRef } from "react";

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: "48px",
    borderRadius: "0.5rem",
    borderColor: state.isFocused ? "#3b82f6" : "#d1d5db",
    boxShadow: state.isFocused ? "0 0 0 1px #3b82f6" : "none",
    "&:hover": { borderColor: "#3b82f6" },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "0 12px",
  }),
  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
  }),
};

const InfoCard = ({ label, value }) => (
  <div className="border rounded-lg p-4">
    <p className="text-xs text-gray-500">{label}</p>
    <p className="mt-1 font-semibold text-gray-900">{value}</p>
  </div>
);

const Detail = ({ label, value }) => (
  <div className="border rounded-lg p-3">
    <p className="text-xs text-gray-500">{label}</p>
    <p className="font-medium text-gray-900 mt-1">{value}</p>
  </div>
);

const AdminBilling = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
  });

  const [form, setForm] = useState({
    userId: "",
    customer: {
      name: "",
      fatherName: "",
      phone: "",
      address: "",
    },
    items: [{ productName: "", quantity: 1, unitPrice: 0 }],
    discount: 0,
    taxAmount: 0,
    paymentMode: "cash",
    remarks: "",
  });

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const [selectedBill, setSelectedBill] = useState(null);
  const printRef = useRef();

  const fetchUsers = async () => {
    try {
      const { data } = await axiosInstance.get("/user/all-users?role=user");
      const options = data.users.map((user) => ({
        value: user._id,
        label: `${user.name} | ${user.phone}`,
      }));

      setUsers(options);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchBills = async () => {
    try {
      setLoading(true);
      const params = { page, limit, ...filters };
      const { data } = await axiosInstance.get("/billing/all-billing", {
        params,
      });
      if (data.success) {
        setBills(data.bills);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      const message = error.response?.data?.message;
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, [page, filters]);

  // Fetch single bill
  const fetchBillDetails = async (id) => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get(`/billing/admin/${id}`);
      if (data.success) {
        setSelectedBill(data.billing);
      }
    } catch (error) {
      const message = error.response?.data?.message;
      console.log(message);
    } finally {
      setLoading(false);
    }
  };

  const subTotal = form.items.reduce(
    (sum, i) => sum + i.quantity * i.unitPrice,
    0,
  );

  const grandTotal = Math.max(
    subTotal - Number(form.discount) + Number(form.taxAmount),
    0,
  );

  const createBilling = async () => {
    try {
      setLoading(true);

      const payload = {
        ...form,
        userId: selectedUser ? selectedUser.value : null,
        discount: Number(form.discount),
        taxAmount: Number(form.taxAmount),
      };

      const { data } = await axiosInstance.post("/billing/create", payload);

      if (data.success) {
        toast.success("Bill created successfully");
        fetchBills();

        setForm({
          userId: "",
          customer: { name: "", fatherName: "", phone: "", address: "" },
          items: [{ productName: "", quantity: 1, unitPrice: 0 }],
          discount: 0,
          taxAmount: 0,
          paymentMode: "cash",
          remarks: "",
        });
        setSelectedUser(null);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const updateBillingStatus = async (billingId, newStatus) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(
        `/billing/status/${billingId}`,
        { paymentStatus: newStatus },
      );

      if (data.success) {
        toast.success(data.message);

        setBills((prev) =>
          prev.map((bill) =>
            bill._id === billingId
              ? { ...bill, paymentStatus: newStatus }
              : bill,
          ),
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update billing status",
      );
    } finally {
      setLoading(false);
    }
  };

  const softDeleteBilling = async (billId) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(
        `/billing/soft-delete/${billId}`,
      );

      if (data.success) {
        toast.success(data.message || "Billing deleted");

        setBills((prev) =>
          prev.map((bill) =>
            bill._id === billId ? { ...bill, isDeleted: true } : bill,
          ),
        );
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete billing");
    } finally {
      setLoading(false);
    }
  };

  const restoreBilling = async (billId) => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.patch(`/billing/restore/${billId}`);

      if (data.success) {
        toast.success(data.message || "Billing restored");

        setBills((prev) =>
          prev.map((bill) =>
            bill._id === billId ? { ...bill, isDeleted: false } : bill,
          ),
        );
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to restore billing");
    } finally {
      setLoading(false);
    }
  };

  const goToPage = (num) => {
    if (num >= 1 && num <= totalPages) setPage(num);
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800">
        Admin Billing Dashboard
      </h1>

      {/* Create Billing Form */}
      <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold border-b pb-4">🧾 Create New Bill</h2>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Select Customer (Optional) *
          </label>
          <Select
            styles={selectStyles}
            options={users}
            value={selectedUser}
            placeholder="Search or Select Customer"
            isClearable={true}
            onChange={(opt) => {
              setSelectedUser(opt);
              setForm((p) => ({
                ...p,

                userId: opt ? opt.value : "",
              }));
            }}
          />
        </div>

        {/* Customer */}
        <div className="border rounded-xl p-6 space-y-4">
          <h3 className="text-xl font-semibold">👤 Customer Details</h3>

          <div className="grid md:grid-cols-2 gap-5">
            <input
              className="input"
              placeholder="Customer Name *"
              value={form.customer.name}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  customer: { ...p.customer, name: e.target.value },
                }))
              }
            />
            <input
              className="input"
              placeholder="Phone *"
              value={form.customer.phone}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  customer: { ...p.customer, phone: e.target.value },
                }))
              }
            />
            <textarea
              className="textarea md:col-span-2"
              placeholder="Address *"
              value={form.customer.address}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  customer: { ...p.customer, address: e.target.value },
                }))
              }
            />
          </div>
        </div>

        {/* Products */}
        <div className="border rounded-xl p-6 space-y-4">
          <h3 className="text-xl font-semibold">📦 Products</h3>

          {form.items.map((item, i) => (
            <div key={i} className="grid md:grid-cols-4 gap-4 items-end">
              <input
                className="input"
                placeholder="Product Name"
                value={item.productName}
                onChange={(e) => {
                  const items = [...form.items];
                  items[i].productName = e.target.value;
                  setForm((p) => ({ ...p, items }));
                }}
              />
              <input
                className="input"
                type="number"
                min={1}
                placeholder="Qty"
                value={item.quantity === 0 ? "" : item.quantity}
                onChange={(e) => {
                  const items = [...form.items];
                  items[i].quantity = Number(e.target.value);
                  setForm((p) => ({ ...p, items }));
                }}
              />
              <input
                className="input"
                type="number"
                min={0}
                placeholder="Unit Price"
                value={item.unitPrice === 0 ? "" : item.unitPrice}
                onChange={(e) => {
                  const items = [...form.items];
                  items[i].unitPrice = Number(e.target.value);
                  setForm((p) => ({ ...p, items }));
                }}
              />
              <div className="text-lg font-semibold text-right">
                ₹ {(Number(item.quantity) || 0) * (Number(item.unitPrice) || 0)}
              </div>
            </div>
          ))}

          <button
            type="button"
            className="text-blue-600 font-semibold hover:underline"
            onClick={() =>
              setForm((p) => ({
                ...p,
                items: [
                  ...p.items,
                  { productName: "", quantity: 1, unitPrice: 0 },
                ],
              }))
            }
          >
            + Add Product
          </button>
        </div>

        {/* Payment */}
        <div className="grid md:grid-cols-2 gap-5">
          <input
            className="input"
            type="number"
            placeholder="Discount"
            value={form.discount}
            onChange={(e) =>
              setForm((p) => ({ ...p, discount: e.target.value }))
            }
          />
          <input
            className="input"
            type="number"
            placeholder="Tax Amount"
            value={form.taxAmount}
            onChange={(e) =>
              setForm((p) => ({ ...p, taxAmount: e.target.value }))
            }
          />
          <select
            className="input"
            value={form.paymentMode}
            onChange={(e) =>
              setForm((p) => ({ ...p, paymentMode: e.target.value }))
            }
          >
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
            <option value="card">Card</option>
            <option value="bank">Bank</option>
          </select>
          <textarea
            className="textarea"
            placeholder="Remarks"
            value={form.remarks}
            onChange={(e) =>
              setForm((p) => ({ ...p, remarks: e.target.value }))
            }
          />
        </div>

        {/* Summary */}
        <div className="border-t pt-6 text-right text-lg font-semibold space-y-1">
          <div>Subtotal: ₹ {subTotal}</div>
          <div className="text-xl">Grand Total: ₹ {grandTotal}</div>
        </div>

        {/* Submit */}
        <button
          type="button"
          disabled={loading}
          onClick={() => createBilling(form)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white
                   py-4 rounded-xl text-xl font-bold transition"
        >
          {loading ? "Creating Bill..." : "Create Bill"}
        </button>
      </div>

      <div className="bg-white border rounded-xl shadow-sm px-6 py-4 max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end gap-4">
          <div className="flex flex-col w-full lg:w-48">
            <label className="text-xs font-medium text-gray-500 mb-1">
              Beneficiary Role
            </label>
            <select
              value={filters.beneficiaryRole}
              onChange={(e) =>
                setFilters({ ...filters, beneficiaryRole: e.target.value })
              }
              className="border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">All Roles</option>
              <option value="agent">Agent</option>
              <option value="sponsorer">Sponsorer</option>
            </select>
          </div>

          <div className="flex flex-col w-full lg:w-48">
            <label className="text-xs font-medium text-gray-500 mb-1">
              Billing Status
            </label>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
              className="border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">All Status</option>
              <option value="draft">Draft</option>
              <option value="finalized">Confirmed</option>
              <option value="approved">Paid</option>
            </select>
          </div>

          <div className="flex flex-col w-full lg:w-44">
            <label className="text-xs font-medium text-gray-500 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) =>
                setFilters({ ...filters, startDate: e.target.value })
              }
              className="border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col w-full lg:w-44">
            <label className="text-xs font-medium text-gray-500 mb-1">
              End Date
            </label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) =>
                setFilters({ ...filters, endDate: e.target.value })
              }
              className="border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex w-full lg:w-auto lg:ml-auto">
            <button
              onClick={() => goToPage(1)}
              className="w-full lg:w-auto px-6 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {/* HEADER */}
        <div className="px-4 sm:px-6 py-4 border-b">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Billing Records
          </h2>
        </div>

        {/* BODY */}
        {loading ? (
          <div className="p-6 text-gray-500">Loading bills…</div>
        ) : bills.length === 0 ? (
          <div className="p-6 text-gray-500">No billing records found.</div>
        ) : (
          <div className="divide-y">
            {bills.map((bill) => {

              const agentComm = bill.commissionLedgerIds?.find(
                (c) => c.beneficiaryRole === "agent",
              );
              const sponsorComm = bill.commissionLedgerIds?.find(
                (c) => c.beneficiaryRole === "sponsorer",
              );

              return (
                <div
                  key={bill._id}
                  className="p-4 sm:p-6 hover:bg-gray-50 transition"
                >
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                    {/* BILL NUMBER */}
                    <div className="lg:col-span-2">
                      <p className="text-xs text-gray-500">Bill Number</p>
                      <p className="font-medium text-gray-900">
                        {bill.billNumber}
                      </p>
                    </div>

                    {/* COMMISSION BREAKDOWN (Agent & Sponsorer) */}
                    <div className="lg:col-span-2 grid grid-cols-2 gap-2 text-center">
                      <div className="bg-gray-50 p-2 rounded">
                        <p className="text-[10px] text-gray-500 uppercase">
                          Agent
                        </p>
                        <p className="font-semibold text-xs text-blue-700">
                          {agentComm
                            ? `₹${agentComm.commissionAmount?.toLocaleString()}`
                            : "-"}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <p className="text-[10px] text-gray-500 uppercase">
                          Sponsorer
                        </p>
                        <p className="font-semibold text-xs text-green-700">
                          {sponsorComm
                            ? `₹${sponsorComm.commissionAmount?.toLocaleString()}`
                            : "-"}
                        </p>
                      </div>
                    </div>

                    {/* REFERRED BY */}
                    <div className="lg:col-span-2">
                      <p className="text-xs text-gray-500">Sponsor</p>
                      <p className="font-medium text-gray-900">
                        {bill.referrerName || (
                          <span className="text-gray-400 text-xs italic">No Sponsor</span>
                        )}
                      </p>
                      {bill.referrerRole && (
                        <p className="text-[10px] text-gray-400 capitalize">{bill.referrerRole}</p>
                      )}
                    </div>

                    {/* CUSTOMER PHONE */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500">Customer Phone</p>
                      <p className="font-medium text-gray-900 truncate">
                        {bill.customer?.phone || "-"}
                      </p>
                    </div>

                    {/* GRAND TOTAL */}
                    <div className="lg:col-span-2">
                      <p className="text-xs text-gray-500">Grand Total</p>
                      <p className="font-semibold text-gray-900">
                        ₹ {bill.grandTotal?.toLocaleString() || 0}
                      </p>
                    </div>

                    {/* PAYMENT MODE */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500">Payment</p>
                      <p className="font-medium text-gray-900">
                        {bill.paymentMode || "-"}
                      </p>
                    </div>

                    {/* ACTIONS */}
                    <div className="lg:col-span-2 flex flex-col gap-2">
                      <button
                        onClick={() => fetchBillDetails(bill._id)}
                        className="px-4 py-2 text-xs rounded-md bg-blue-600 text-white hover:bg-blue-700 transition w-full"
                      >
                        View
                      </button>

                      <Select
                        value={{
                          value: bill.paymentStatus,
                          label:
                            bill.paymentStatus.charAt(0).toUpperCase() +
                            bill.paymentStatus.slice(1),
                        }}
                        onChange={(option) =>
                          updateBillingStatus(bill._id, option.value)
                        }
                        options={[
                          { value: "pending", label: "Pending" },
                          { value: "paid", label: "Paid" },
                          { value: "refunded", label: "Refunded" },
                        ]}
                        className="w-full text-xs"
                      />

                      {!bill.isDeleted ? (
                        <button
                          onClick={() => softDeleteBilling(bill._id)}
                          className="px-4 py-2 text-xs rounded-md bg-gray-700 text-white hover:bg-gray-800 transition w-full"
                        >
                          Delete
                        </button>
                      ) : (
                        <button
                          onClick={() => restoreBilling(bill._id)}
                          className="px-4 py-2 text-xs rounded-md bg-purple-600 text-white hover:bg-purple-700 transition w-full"
                        >
                          Restore
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {totalPages > 0 && bills.length > 0 && (
        <div className="flex justify-between items-center mt-6">
          <p className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              className="px-3 py-1 rounded border text-sm disabled:opacity-50"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => goToPage(num)}
                className={`px-3 py-1 rounded text-sm ${page === num
                  ? "bg-blue-600 text-white"
                  : "border hover:bg-gray-100"
                  }`}
              >
                {num}
              </button>
            ))}

            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              className="px-3 py-1 rounded border text-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {selectedBill && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center">
          <div className="bg-white w-full md:max-w-5xl md:rounded-xl rounded-t-xl max-h-[95vh] overflow-hidden shadow-xl flex flex-col">
            {/* HEADER */}
            <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                  Bill #{selectedBill.billNumber}
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedBill.createdAt
                    ? new Date(selectedBill.createdAt).toLocaleDateString()
                    : "Date N/A"}
                </p>
              </div>
              <button
                onClick={() => setSelectedBill(null)}
                className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-600"
              >
                ✕
              </button>
            </div>

            {/* CONTENT (SCROLLABLE) */}
            <div
              ref={printRef}
              className="p-6 space-y-8 overflow-y-auto flex-1"
            >
              {/* CUSTOMER INFO */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  Customer Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <Detail label="Name" value={selectedBill.customer?.name} />
                  <Detail
                    label="Father Name"
                    value={selectedBill.customer?.fatherName || "-"}
                  />
                  <Detail label="Phone" value={selectedBill.customer?.phone} />
                  <Detail
                    label="Address"
                    value={selectedBill.customer?.address}
                  />
                  <Detail
                    label="Referred By"
                    value={
                      selectedBill.referrerName
                        ? `${selectedBill.referrerName}${selectedBill.referrerRole ? ` (${selectedBill.referrerRole})` : ""}`
                        : "No Referral"
                    }
                  />
                </div>
              </div>

              {/* COMMISSION BREAKDOWN */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  Commission Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-3 rounded border border-gray-200">
                    <p className="text-xs text-gray-500 uppercase">Agent</p>
                    <p className="font-medium text-gray-900 text-sm">
                      {selectedBill.commissionBreakdown?.agent?.name ||
                        "No Agent"}
                    </p>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-gray-500">
                        Rate:{" "}
                        {selectedBill.commissionBreakdown?.agent?.rate || 0}%
                      </span>
                      <span className="text-xs font-semibold text-blue-600">
                        ₹{" "}
                        {selectedBill.commissionBreakdown?.agent?.amount?.toLocaleString() ||
                          0}
                      </span>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded border border-gray-200">
                    <p className="text-xs text-gray-500 uppercase">Sponsorer</p>
                    <p className="font-medium text-gray-900 text-sm">
                      {selectedBill.commissionBreakdown?.sponsorer?.name ||
                        "No Sponsorer"}
                    </p>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-gray-500">
                        Rate:{" "}
                        {selectedBill.commissionBreakdown?.sponsorer?.rate || 0}
                        %
                      </span>
                      <span className="text-xs font-semibold text-green-600">
                        ₹{" "}
                        {selectedBill.commissionBreakdown?.sponsorer?.amount?.toLocaleString() ||
                          0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* BILL ITEMS */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  Items
                </h3>
                <div className="border rounded-lg overflow-hidden text-sm">
                  <div className="grid grid-cols-4 bg-gray-50 font-medium text-gray-600 px-4 py-2">
                    <span>Product</span>
                    <span>Qty</span>
                    <span>Unit Price</span>
                    <span>Total</span>
                  </div>
                  {selectedBill.items?.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-4 px-4 py-2 border-t"
                    >
                      <span>{item.productName}</span>
                      <span>{item.quantity}</span>
                      <span>₹ {item.unitPrice?.toLocaleString()}</span>
                      <span>₹ {item.totalPrice?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AMOUNTS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <InfoCard
                  label="Sub Total"
                  value={`₹ ${selectedBill.subTotal?.toLocaleString()}`}
                />
                <InfoCard
                  label="Discount"
                  value={`₹ ${selectedBill.discount?.toLocaleString()}`}
                />
                <InfoCard
                  label="Tax"
                  value={`₹ ${selectedBill.taxAmount?.toLocaleString()}`}
                />
                <InfoCard
                  label="Grand Total"
                  value={`₹ ${selectedBill.grandTotal?.toLocaleString()}`}
                />
              </div>

              {/* REMARKS */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">
                  Remarks
                </h3>
                <p className="text-sm">{selectedBill.remarks || "N/A"}</p>
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t bg-white">
              <button
                onClick={() => setSelectedBill(null)}
                className="px-5 py-2 text-sm rounded-md border border-gray-300 hover:bg-gray-100"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-6 py-2 text-sm font-medium rounded-md bg-green-600 text-white hover:bg-green-700 print:hidden"
              >
                Print Bill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBilling;
