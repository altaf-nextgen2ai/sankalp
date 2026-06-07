import mongoose from "mongoose";

const referralCodeSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    ownerRole: {
      type: String,
      enum: ["sponsorer", "agent"],
      required: true,
      index: true,
    },

    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      index: true,
    },

    referralLink: {
      type: String,
      required: true,
    },

    targetRole: {
      type: String,
      enum: ["agent", "user"],
      required: true,
    },

    usageCount: {
      type: Number,
      default: 0,
    },

    maxUsageAllowed: {
      type: Number,
    },

    expiresAt: {
      type: Date,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    blockedReason: {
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

referralCodeSchema.pre(/^find/, function (next) {
  const filter = this.getFilter();

  if (filter.hasOwnProperty("isDeleted")) {
    return next();
  }

  this.where({ isDeleted: false });
  next();
});

const ReferralCode = mongoose.model("ReferralCode", referralCodeSchema);
export default ReferralCode;
