import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    productName: {
      english: { type: String, required: true },
      hindi: { type: String },
    },

    variant: { type: String },
    quantity: { type: Number, required: true, min: 1, default: 1 },

    unitPrice: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0, default: 0 },
    finalPrice: { type: Number, required: true, min: 0 },

    totalPrice: { type: Number, required: true, min: 0 },

    media: [
      {
        secure_url: { type: String },
        public_id: { type: String },
      },
    ],

    metaSnapshot: { type: mongoose.Schema.Types.Mixed },

    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },
  },
  { timestamps: true }
);

orderItemSchema.pre(/^find/, function (next) {
  const filter = this.getFilter();

  if (filter.hasOwnProperty("isDeleted")) {
    return next();
  }

  this.where({ isDeleted: false });
  next();
});

const OrderItem = mongoose.model("OrderItem", orderItemSchema);
export default OrderItem;
