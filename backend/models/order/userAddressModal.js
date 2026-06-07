import mongoose from "mongoose";

const userAddressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    name: { type: String, required: true },
    phone: { type: String, required: true },

    addressLine1: { type: String, required: true },
    addressLine2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true, default: "India" },
    pinCode: { type: String, required: true },
    landmark: { type: String },

    type: { type: String, enum: ["Home", "Office", "Other"], default: "Home" },
    isDefault: { type: Boolean, default: false },

    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },

    metadata: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

userAddressSchema.pre(/^find/, function (next) {
  const filter = this.getFilter();

  if (filter.hasOwnProperty("isDeleted")) {
    return next();
  }

  this.where({ isDeleted: false });
  next();
});

const UserAddress = mongoose.model("UserAddress", userAddressSchema);
export default UserAddress;
