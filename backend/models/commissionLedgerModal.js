import mongoose from "mongoose";

const commissionLedgerSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },

    beneficiaryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    beneficiaryRole: {
      type: String,
      enum: ["sponsorer", "agent"],
      required: true,
      index: true,
    },

    sourceUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    referralId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Referral",
      required: true,
      index: true,
    },

    orderAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    commissionRate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    commissionAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    transactionType: {
      type: String,
      enum: ["credit", "debit"],
      required: true,
    },

    walletBalanceBefore: {
      type: Number,
      required: true,
    },

    walletBalanceAfter: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "reversed"],
      default: "pending",
      index: true,
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    approvedAt: {
      type: Date,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },

    deletedAt: {
      type: Date,
    },

    remarks: {
      type: String,
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  { timestamps: true }
);

commissionLedgerSchema.pre(/^find/, function (next) {
  this.where({ isDeleted: false });
  next();
});

const CommissionLedger = mongoose.model(
  "CommissionLedger",
  commissionLedgerSchema
);

export default CommissionLedger;
