import mongoose from "mongoose";

const referralSchema = new mongoose.Schema(
  {
    referrerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    referrerRole: {
      type: String,
      enum: ["sponsorer", "agent"],
      required: true,
      index: true,
    },

    referredUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    referredRole: {
      type: String,
      enum: ["agent", "user"],
      required: true,
      index: true,
    },

    referralCode: {
      type: String,
      required: true,
      uppercase: true,
      index: true,
    },

    isValid: {
      type: Boolean,
      default: true,
    },

    invalidReason: {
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

    metaSnapshot: {
      referrerCommissionRate: Number,
      platformVersion: String,
    },
  },
  { timestamps: true }
);

referralSchema.pre(/^find/, function (next) {
  const filter = this.getFilter();

  if (filter.hasOwnProperty("isDeleted")) {
    return next();
  }

  this.where({ isDeleted: false });
  next();
});

const Referral = mongoose.model("Referral", referralSchema);
export default Referral;
