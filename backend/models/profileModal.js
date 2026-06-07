import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    code: { type: String, unique: true, uppercase: true, index: true },

    commissionRate: { type: Number, min: 0, max: 100, default: 0 },
    commissionOverrideByAdmin: { type: Boolean, default: false },

    walletBalance: { type: Number, default: 0 },
    pendingCommission: { type: Number, default: 0 },
    totalCommissionEarned: { type: Number, default: 0 },
    totalCommissionPaid: { type: Number, default: 0 },
    lastPayoutAt: { type: Date },
    payoutHold: { type: Boolean, default: false },

    kycStatus: { type: String, enum: ["pending", "verified", "rejected"], default: "pending", index: true },
    kycRejectedReason: { type: String },

    riskLevel: { type: String, enum: ["low", "medium", "high"], default: "low" },
    isActive: { type: Boolean, default: false, index: true },
    isBlocked: { type: Boolean, default: false },
    blockedReason: { type: String },

    bankDetails: {
      accountHolderName: { type: String },
      accountNumber: { type: String },
      bankName: { type: String },
      branchName: { type: String },
      ifscCode: { type: String },
      upiId: { type: String },
    },

    approvedAt: { type: Date },
  },
  { timestamps: true }
);

profileSchema.pre("save", function (next) {
  if (this.isNew) {
    this.kycStatus = "pending";
    this.isActive = false;
  }
  next();
});

const Profile = mongoose.model("Profile", profileSchema);
export default Profile;
