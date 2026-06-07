import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    // 🔒 SNAPSHOT (price change se bachne ke liye)
    price: {
      type: Number,
      required: true,
    },

    discountPrice: {
      type: Number,
    },

    name: {
      type: String,
      required: true,
    },

    image: {
      type: String,
    },
  },
  { _id: false }
);

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    items: [cartItemSchema],

    totalQuantity: {
      type: Number,
      default: 0,
    },

    totalPrice: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

cartSchema.pre("save", function (next) {
  let totalQty = 0;
  let totalPrice = 0;

  this.items.forEach((item) => {
    totalQty += item.quantity;

    const finalPrice =
      item.discountPrice && item.discountPrice > 0
        ? item.discountPrice
        : item.price;

    totalPrice += finalPrice * item.quantity;
  });

  this.totalQuantity = totalQty;
  this.totalPrice = totalPrice;

  next();
});
cartSchema.index({ user: 1 });
cartSchema.index({ "items.product": 1 });

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
