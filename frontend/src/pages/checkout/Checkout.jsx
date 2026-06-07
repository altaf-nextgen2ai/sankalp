import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearCartAPI } from "../../redux/cartAction";
import axiosInstance from "../../utils/axiosInstance";
import toast from "react-hot-toast";

const Checkout = () => {
  const dispatch = useDispatch();

  const { items } = useSelector((state) => state.cart);

  console.log(items);

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showNewForm, setShowNewForm] = useState(false);

  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India",
    landmark: "",
    type: "Home",
  });

  const navigate = useNavigate();

  const totalAmount = items.reduce(
    (acc, item) => acc + item.finalPrice * item.quantity,
    0
  );

  const totalDiscount = items.reduce(
    (acc, item) => acc + (item.unitPrice - item.finalPrice) * item.quantity,
    0
  );

  const taxRate = 0.18;
  const tax = totalAmount * taxRate;

  const grandTotal = totalAmount + tax;

  const fetchAddresses = async (options = { preserveSelection: true }) => {
    if (loading) return;

    try {
      setLoading(true);

      const { data } = await axiosInstance.get("/userAddress/my-address");

      const addresses = Array.isArray(data?.addresses) ? data.addresses : [];

      setAddresses(addresses);

      if (options.preserveSelection && selectedAddress?._id) {
        const stillExists = addresses.find(
          (addr) => addr._id === selectedAddress._id
        );

        if (stillExists) {
          setSelectedAddress(stillExists);
          return;
        }
      }

      const defaultAddress = addresses.find((addr) => addr.isDefault);
      setSelectedAddress(defaultAddress || null);
    } catch (error) {
      console.error("FETCH_ADDRESSES_ERROR:", error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to fetch addresses. Please refresh."
      );

      setAddresses([]);
      setSelectedAddress(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const createAddress = async () => {
    if (loading) return;

    try {
      setLoading(true);

      if (
        !newAddress.name ||
        !newAddress.phone ||
        !newAddress.addressLine1 ||
        !newAddress.city ||
        !newAddress.state ||
        !newAddress.pinCode
      ) {
        toast.error("Please fill all required address fields");
        return;
      }

      const { data } = await axiosInstance.post(
        "/userAddress/create",
        newAddress
      );

      if (data.success) {
        toast.success(data?.message || "Address added successfully");

        setShowNewForm(false);
        setNewAddress({
          name: "",
          phone: "",
          addressLine1: "",
          addressLine2: "",
          city: "",
          state: "",
          pinCode: "",
          country: "India",
          landmark: "",
          type: "Home",
        });

        await fetchAddresses();
      }
    } catch (error) {
      console.error("CREATE_ADDRESS_ERROR:", error);

      const message =
        error?.response?.data?.message ||
        "Failed to add address. Please try again.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const setDefault = async (addressId) => {
    if (!addressId || loading) return;

    try {
      setLoading(true);

      setAddresses((prev) =>
        prev.map((addr) => ({
          ...addr,
          isDefault: addr._id === addressId,
        }))
      );

      const { data } = await axiosInstance.patch(
        `/userAddress/default/${addressId}`
      );

      if (data.success) {
        toast.success(data?.message || "Default address updated");
      }
    } catch (error) {
      console.error("SET_DEFAULT_ADDRESS_ERROR:", error);

      toast.error(
        error?.response?.data?.message || "Unable to update default address"
      );

      await fetchAddresses();
    } finally {
      setLoading(false);
    }
  };

  const deleteAddress = async (addressId) => {
    if (!addressId || loading) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this address?"
    );
    if (!confirmDelete) return;

    try {
      setLoading(true);

      setAddresses((prev) => prev.filter((addr) => addr._id !== addressId));

      const { data } = await axiosInstance.patch(
        `/userAddress/soft-delete/${addressId}`
      );

      if (data.success) {
        toast.success(data?.message || "Address deleted successfully");

        setSelectedAddress((prev) => (prev?._id === addressId ? null : prev));
      }
    } catch (error) {
      console.error("DELETE_ADDRESS_ERROR:", error);

      toast.error(error?.response?.data?.message || "Failed to delete address");

      await fetchAddresses();
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (!selectedAddress) {
      toast.warning("Please select a delivery address");
      return;
    }

    try {
      const orderItems = items.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        variant: item.variant || null,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        discountPrice: item.discountPrice || 0,
        finalPrice: item.finalPrice,
        totalPrice: item.totalPrice,
        media: Array.isArray(item.media) ? item.media : [],
        metaSnapshot: item.metaSnapshot || {},
      }));

      const { data } = await axiosInstance.post("/order/create", {
        shippingAddressId: selectedAddress._id,
        shippingAddressSnapshot: selectedAddress,
        items: orderItems,
        notes: "",
        totalAmount,
        totalDiscount,
        grandTotal,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/orders");
        dispatch(clearCartAPI());
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to place order. Please try again."
      );
    }
  };

  if (!items.length) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="text-gray-600 mt-2">Your cart is empty</p>
        <Link to="/products" className="mt-4 text-orange-600 font-semibold">
          Go to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-24 px-4 lg:px-20">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <form
        onSubmit={handleSubmitOrder}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* ================= ADDRESS SECTION ================= */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Delivery Address</h2>
              <button
                type="button"
                onClick={() => setShowNewForm(!showNewForm)}
                className="text-orange-600 font-semibold"
              >
                + Add New
              </button>
            </div>

            {/* SAVED ADDRESSES */}
            <div className="space-y-4">
              {addresses?.map((addr) => (
                <div
                  key={addr._id}
                  className={`border rounded-lg p-4 cursor-pointer ${
                    selectedAddress?._id === addr._id
                      ? "border-orange-600 bg-orange-50"
                      : ""
                  }`}
                  onClick={() => setSelectedAddress(addr)}
                >
                  <div className="flex justify-between">
                    <div>
                      <p className="font-semibold">
                        {addr.name} ({addr.type})
                      </p>
                      <p className="text-sm text-gray-600">
                        {addr.addressLine1}, {addr.city}, {addr.state} -{" "}
                        {addr.pinCode}
                      </p>
                      <p className="text-sm">📞 {addr.phone}</p>
                    </div>
                    <div className="text-sm space-y-1 text-right">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefault(addr._id)}
                          className="text-blue-600 block"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteAddress(addr._id)}
                        className="text-red-600 block"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* NEW ADDRESS FORM */}
            {showNewForm && (
              <div className="mt-6 border-t pt-4 grid grid-cols-2 gap-4">
                {Object.keys(newAddress).map(
                  (key) =>
                    key !== "type" && (
                      <input
                        key={key}
                        placeholder={key}
                        value={newAddress[key]}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            [key]: e.target.value,
                          })
                        }
                        className="border px-3 py-2 rounded"
                      />
                    )
                )}
                <button
                  type="button"
                  onClick={createAddress}
                  disabled={loading}
                  className="col-span-2 bg-orange-600 text-white py-2 rounded"
                >
                  Save Address
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ================= ORDER SUMMARY ================= */}
        <div className="bg-white rounded-lg shadow p-6 h-fit sticky top-28">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {items.map((item) => (
            <div key={item.productId} className="mb-4 border-b pb-2">
              <div className="flex justify-between">
                <p className="font-medium">{item.productName}</p>
                <span>₹ {item.unitPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <p>Quantity: {item.quantity}</p>
                <p>Total: ₹ {(item.unitPrice * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}

          <div className="border-t pt-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ {totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (18%)</span>
              <span>₹ {tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-orange-600">₹ {grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-orange-600 text-white py-3 rounded"
          >
            Place Order
          </button>

          <Link
            to="/cart"
            className="block text-center mt-3 bg-gray-200 py-3 rounded"
          >
            Back to Cart
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
