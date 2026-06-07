import mongoose from "mongoose";
import Cart from "../models/cartModal.js";
import Product from "../models/productModal.js";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import ErrorHandler from "../utils/ErrorHandler.js";

export const addToCart = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return next(new ErrorHandler("Product ID is required", 400));
  }

  if (quantity < 1) {
    return next(new ErrorHandler("Quantity must be at least 1", 400));
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const product = await Product.findOne({
      _id: productId,
      isActive: true,
      isDeleted: false,
    }).session(session);

    if (!product) {
      throw new ErrorHandler("Product not found", 404);
    }

    if (product.stock < quantity) {
      throw new ErrorHandler("Insufficient product stock", 400);
    }

    let cart = await Cart.findOne({ user: userId }).session(session);

    const finalPrice =
      product.discountPrice && product.discountPrice > 0
        ? product.discountPrice
        : product.price;

    if (!cart) {
      cart = await Cart.create(
        [
          {
            user: userId,
            items: [
              {
                product: product._id,
                quantity,
                price: product.price,
                discountPrice: product.discountPrice,
                name: product.name.english,
                image: product.images?.[0]?.secure_url,
              },
            ],
          },
        ],
        { session }
      );
      cart = cart[0];
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({
          product: product._id,
          quantity,
          price: product.price,
          discountPrice: product.discountPrice,
          name: product.name.english,
          image: product.images?.[0]?.secure_url,
        });
      }
    }

    await cart.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      data: cart,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(error);
  }
});

export const getMyCart = CatchAsyncError(async (req, res, next) => {
  const userId = req.user?._id;

  if (!userId) {
    return next(new ErrorHandler("Unauthorized access", 401));
  }

  const cart = await Cart.findOne({ user: userId })
    .populate({
      path: "items.product",
      select: `
        _id 
        name 
        slug 
        price 
        discountPrice 
        images 
        stock 
        isActive 
        category 
        brand 
        specifications
      `,
    })
    .lean();

  if (!cart) {
    return res.status(200).json({
      success: true,
      data: {
        items: [],
        totalQuantity: 0,
        totalAmount: 0,
        totalDiscount: 0,
        grandTotal: 0,
      },
    });
  }

  let totalAmount = 0;
  let totalDiscount = 0;

  const items = cart.items.map((item) => {
    const product = item.product;

    const unitPrice = product?.price ?? item.price;
    const discountPrice = product?.discountPrice ?? 0;
    const finalPrice =
      discountPrice > 0 ? discountPrice : unitPrice;

    const itemTotal = finalPrice * item.quantity;

    totalAmount += unitPrice * item.quantity;
    totalDiscount +=
      discountPrice > 0
        ? (unitPrice - discountPrice) * item.quantity
        : 0;

    return {
      productId: product?._id || null,
      productName: product?.name?.english || item.name,

      variant: item.variant || null,

      quantity: item.quantity,

      unitPrice,
      discountPrice,
      finalPrice,
      totalPrice: itemTotal,

      media: product?.images?.map((img) => img.secure_url) || [],

      metaSnapshot: {
        slug: product?.slug || null,
        category: product?.category || null,
        brand: product?.brand || null,
        specifications: product?.specifications || [],
      },

      stock: product?.stock ?? 0,
      isAvailable: product?.isActive ?? false,
    };
  });

  const response = {
    cartId: cart._id,
    items,

    totalQuantity: cart.totalQuantity,
    totalAmount,
    totalDiscount,
    grandTotal: totalAmount - totalDiscount,

    updatedAt: cart.updatedAt,
  };

  res.status(200).json({
    success: true,
    data: response,
  });
});


export const updateCartItemQuantity = CatchAsyncError(
  async (req, res, next) => {
    const userId = req.user?._id;
    const { productId, quantity } = req.body;

    if (!userId) {
      return next(new ErrorHandler("Unauthorized access", 401));
    }

    if (!productId) {
      return next(new ErrorHandler("Product ID is required", 400));
    }

    if (!quantity || quantity < 1) {
      return next(
        new ErrorHandler("Quantity must be greater than or equal to 1", 400)
      );
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const product = await Product.findOne({
        _id: productId,
        isActive: true,
        isDeleted: false,
      }).session(session);

      if (!product) {
        throw new ErrorHandler("Product not found", 404);
      }

      if (product.stock < quantity) {
        throw new ErrorHandler("Insufficient stock available", 400);
      }

      const cart = await Cart.findOne({ user: userId }).session(session);

      if (!cart) {
        throw new ErrorHandler("Cart not found", 404);
      }

      const item = cart.items.find(
        (item) => item.product.toString() === productId
      );

      if (!item) {
        throw new ErrorHandler("Product not found in cart", 404);
      }

      item.quantity = quantity;

      await cart.save({ session });

      await session.commitTransaction();
      session.endSession();

      res.status(200).json({
        success: true,
        message: "Cart item quantity updated successfully",
        data: {
          productId,
          quantity,
          totalQuantity: cart.totalQuantity,
          totalPrice: cart.totalPrice,
        },
      });
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      return next(error);
    }
  }
);

export const removeFromCart = CatchAsyncError(async (req, res, next) => {
  const userId = req.user?._id;
  const { productId } = req.params;

  if (!userId) {
    return next(new ErrorHandler("Unauthorized access", 401));
  }

  if (!productId) {
    return next(new ErrorHandler("Product ID is required", 400));
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const cart = await Cart.findOne({ user: userId }).session(session);

    if (!cart) {
      throw new ErrorHandler("Cart not found", 404);
    }

    const initialLength = cart.items.length;

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    if (cart.items.length === initialLength) {
      throw new ErrorHandler("Product not found in cart", 404);
    }

    await cart.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: "Product removed from cart successfully",
      data: {
        totalQuantity: cart.totalQuantity,
        totalPrice: cart.totalPrice,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(error);
  }
});

export const clearCart = CatchAsyncError(async (req, res, next) => {
  const userId = req.user?._id;

  if (!userId) {
    return next(new ErrorHandler("Unauthorized access", 401));
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const cart = await Cart.findOne({ user: userId }).session(session);

    if (!cart) {
      throw new ErrorHandler("Cart not found", 404);
    }

    cart.items = [];
    cart.totalQuantity = 0;
    cart.totalPrice = 0;

    await cart.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(error);
  }
});