import mongoose from "mongoose";

const codCollectionSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    collectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    amountCollected: { type: Number, required: true, min: 0 },
    discountCollected: { type: Number, default: 0, min: 0 },
    grandTotalCollected: { type: Number, required: true, min: 0 },

    collectionStatus: {
      type: String,
      enum: ["PENDING", "COLLECTED", "REMITTED", "FAILED"],
      default: "PENDING",
    },

    collectedAt: { type: Date },
    remittedAt: { type: Date },

    notes: { type: String },

    metadata: { type: mongoose.Schema.Types.Mixed },

    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },
  },
  { timestamps: true }
);

codCollectionSchema.pre(/^find/, function (next) {
  const filter = this.getFilter();

  if (filter.hasOwnProperty("isDeleted")) {
    return next();
  }

  this.where({ isDeleted: false });
  next();
});

const CODCollection = mongoose.model("CODCollection", codCollectionSchema);
export default CODCollection;
