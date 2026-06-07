import mongoose from "mongoose";

const billingSchema = new mongoose.Schema(
  {
    beneficiaryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    commissionLedgerIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CommissionLedger",
        index: true,
      },
    ],

    beneficiaryRole: {
      type: String,
      enum: ["sponsorer", "agent", "user"],
      required: true,
      index: true,
    },
    customer: {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      fatherName: {
        type: String,
        trim: true,
      },
      phone: {
        type: String,
        required: true,
        index: true,
      },
      address: {
        type: String,
        required: true,
      },
    },

    // 🔹 Products (Bill Items)
    items: [
      {
        productName: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        unitPrice: {
          type: Number,
          required: true,
          min: 0,
        },
        totalPrice: {
          type: Number,
          required: true,
          min: 0,
        },
      },
    ],

    // 🔹 Bill Amounts
    subTotal: {
      type: Number,
      required: true,
      default: 0,
    },
    discount: {
      type: Number,
      default: 0,
    },
    taxAmount: {
      type: Number,
      default: 0,
    },
    grandTotal: {
      type: Number,
      required: true,
      default: 0,
    },

    // 🔹 Bill Meta
    billNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      index: true,
    },

    paymentMode: {
      type: String,
      enum: ["cash", "upi", "card", "netbanking"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "refunded"],
      default: "paid",
      index: true,
    },

    remarks: {
      type: String,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
    deletedAt: {
      type: Date,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  { timestamps: true }
);

billingSchema.pre(/^find/, function (next) {
  if (!this.getOptions().withDeleted) {
    this.where({ isDeleted: false });
  }
  next();
});

const Billing = mongoose.model("Billing", billingSchema);
export default Billing;
