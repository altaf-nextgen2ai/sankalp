import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    referralId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Referral",
    },

    paymentMode: {
      type: String,
      enum: ["COD", "ONLINE"],
      required: true,
      default: "COD",
    },

    paymentStatus: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
    },

    totalAmount: { type: Number, required: true, min: 0 },
    totalDiscount: { type: Number, default: 0, min: 0 },
    grandTotal: { type: Number, required: true, min: 0 },

    orderStatus: {
      type: String,
      enum: [
        "CREATED",
        "CONFIRMED",
        "PACKED",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "CANCELLED",
        "RETURN_REQUESTED",
        "RETURNED",
      ],
      default: "CREATED",
    },

    shippingAddressId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserAddress",
      required: true,
    },

    shippingAddressSnapshot: {
      name: { type: String },
      phone: { type: String },
      addressLine1: { type: String },
      addressLine2: { type: String },
      city: { type: String },
      state: { type: String },
      country: { type: String, default: "India" },
      pinCode: { type: String },
      landmark: { type: String },
      type: { type: String, enum: ["Home", "Office", "Other"] },
    },

    items: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "OrderItem"
      },
    ],

    notes: { type: String },

    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },

    metadata: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

orderSchema.pre(/^find/, function (next) {
  const filter = this.getFilter();

  if (filter.hasOwnProperty("isDeleted")) {
    return next();
  }

  this.where({ isDeleted: false });
  next();
});

const Order = mongoose.model("Order", orderSchema);
export default Order;
