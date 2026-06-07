import mongoose from "mongoose";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import Referral from "../models/refferalModal.js";
import Order from "../models/order/orderModal.js";
import OrderItem from "../models/order/orderItemModal.js";
import CommissionLedger from "../models/commissionLedgerModal.js";
import Payment from "../models/order/paymentModal.js";

export const createOrder = CatchAsyncError(async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user._id;
    const {
      shippingAddressId,
      shippingAddressSnapshot,
      items,
      notes,
      totalAmount,
      totalDiscount,
      grandTotal,
    } = req.body;

    // Validation
    if (!shippingAddressId)
      return next(new ErrorHandler("shippingAddressId is required", 400));
    if (!items || !items.length)
      return next(new ErrorHandler("At least one order item is required", 400));
    if (totalAmount === undefined)
      return next(new ErrorHandler("totalAmount is required", 400));
    if (grandTotal === undefined)
      return next(new ErrorHandler("grandTotal is required", 400));

    // Referral logic
    let agentId = null;
    let sponsorerId = null;
    let userReferral = null;
    let agentReferral = null;

    userReferral = await Referral.findOne({
      referredUserId: userId,
      referredRole: "user",
      isValid: true,
    });

    if (userReferral) {
      agentId = userReferral.referrerId;

      agentReferral = await Referral.findOne({
        referredUserId: agentId,
        referredRole: "agent",
        isValid: true,
      });
      if (agentReferral) sponsorerId = agentReferral.referrerId;
    }

    const orderNumber = `ORD-${Date.now()}`;

    const order = await Order.create(
      [
        {
          userId,
          referralId: userReferral?._id || null,
          shippingAddressId,
          shippingAddressSnapshot,
          items: [],
          paymentMode: "COD",
          notes,
          totalAmount,
          totalDiscount: totalDiscount || 0,
          grandTotal,
          orderNumber,
        },
      ],
      { session }
    );

    const orderId = order[0]._id;

    const orderItems = await OrderItem.insertMany(
      items.map((item) => ({
        orderId,
        productId: item.productId,
        productName: { english: item.productName || "Unknown Product" },
        variant: item.variant || null,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        discountPrice: item.discountPrice || 0,
        finalPrice: item.finalPrice,
        totalPrice: item.totalPrice,
        media: Array.isArray(item.media)
          ? item.media.map((m, idx) => ({
              secure_url: m,
              public_id: `media-${Date.now()}-${idx}`,
            }))
          : [],

        metaSnapshot: item.metaSnapshot || {},
      })),
      { session }
    );

    order[0].items = orderItems.map((i) => i._id);
    await order[0].save({ session });

    // Commission entries
    const commissionEntries = [];

    if (agentId) {
      commissionEntries.push({
        orderId,
        referralId: userReferral._id,
        sourceUserId: userId,
        beneficiaryRole: "agent",
        beneficiaryId: agentId,
        orderAmount: grandTotal,
        commissionRate: 2,
        commissionAmount: (grandTotal * 2) / 100,
        transactionType: "credit",
        walletBalanceBefore: 0,
        walletBalanceAfter: (grandTotal * 2) / 100,
        status: "pending",
      });
    }

    if (sponsorerId) {
      commissionEntries.push({
        orderId,
        referralId: agentReferral._id,
        sourceUserId: userId,
        beneficiaryRole: "sponsorer",
        beneficiaryId: sponsorerId,
        orderAmount: grandTotal,
        commissionRate: 5,
        commissionAmount: (grandTotal * 5) / 100,
        transactionType: "credit",
        walletBalanceBefore: 0,
        walletBalanceAfter: (grandTotal * 5) / 100,
        status: "pending",
      });
    }

    if (commissionEntries.length) {
      await CommissionLedger.insertMany(commissionEntries, { session });
    }

    // Create payment record
    await Payment.create(
      [
        {
          orderId,
          userId,
          amount: totalAmount,
          discount: totalDiscount || 0,
          grandTotal,
          paymentMode: "COD",
          paymentStatus: "PENDING",
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({
      success: true,
      message:
        "Order created successfully with orderItems, pending commissions, and payment record (COD)",
      order: order[0],
      orderItems,
      commissionEntries,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    next(new ErrorHandler(error.message, 500));
  }
});

export const getCustomerOrders = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;

  const orders = await Order.find({ userId })
    .populate({
      path: "items",
      model: "OrderItem",
    })
    .sort({ createdAt: -1 });

  if (!orders || orders.length === 0)
    return next(new ErrorHandler("No orders found for this user", 404));

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  });
});

export const getCustomerOrderDetails = CatchAsyncError(
  async (req, res, next) => {
    const userId = req.user._id;
    const orderId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(orderId))
      return next(new ErrorHandler("Invalid orderId", 400));

    const order = await Order.findOne({ _id: orderId, userId })
      .populate({
        path: "items",
        model: OrderItem,
      })
      .lean();

    if (!order) return next(new ErrorHandler("Order not found", 404));

    const payment = await Payment.findOne({ orderId: order._id });

    const commissions = await CommissionLedger.find({ orderId: order._id });

    res.status(200).json({
      success: true,
      order,
      payment,
      commissions,
    });
  }
);

export const cancelOrder = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const orderId = req.params.id;

  const { status } = req.body;

  if (!status || status !== "CANCELLED") {
    return next(
      new ErrorHandler(
        "Invalid status. Only 'CANCELLED' is allowed for this API",
        400
      )
    );
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const order = await Order.findOne({ _id: orderId, userId }).session(
      session
    );

    if (!order) return next(new ErrorHandler("Order not found", 404));

    if (
      ["DELIVERED", "CANCELLED", "RETURNED", "RETURN_REQUESTED"].includes(
        order.orderStatus
      )
    ) {
      return next(
        new ErrorHandler(
          `Order cannot be cancelled. Current status: ${order.orderStatus}`,
          400
        )
      );
    }

    order.orderStatus = "CANCELLED";
    await order.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    next(new ErrorHandler(error.message, 500));
  }
});

// admin api

export const getLightweightOrders = CatchAsyncError(async (req, res, next) => {
  const { search, limit = 20 } = req.query;

  const query = {};
  if (search) {
    query.orderNumber = { $regex: search, $options: "i" };
  }

  const orders = await Order.find(query)
    .select("orderNumber userId") 
    .populate({
      path: "userId",
      select: "name _id", 
    })
    .sort({ createdAt: -1 })
    .limit(parseInt(limit));

  const formatted = orders.map((o) => ({
    orderId: o._id,
    orderNumber: o.orderNumber,
    userId: o.userId?._id || null,
    userName: o.userId?.name || "Unknown User",
  }));

  res.status(200).json({
    success: true,
    total: formatted.length,
    orders: formatted,
  });
});

export const getAllOrdersAdmin = CatchAsyncError(async (req, res, next) => {
  try {
    let { page = 1, limit = 20, status, search } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const filter = {};
    if (status) filter.orderStatus = status;

    if (search) {
      const searchRegex = new RegExp(search, "i");
      filter.$or = [{ orderNumber: { $regex: searchRegex } }];
    }

    const totalOrders = await Order.countDocuments(filter);
    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("userId", "name email phone role")
      .populate("items")
      .populate(
        "referralId",
        "referrerId referrerRole referredUserId referredRole"
      );

    res.status(200).json({
      success: true,
      total: totalOrders,
      page,
      limit,
      orders,
    });
  } catch (error) {
    next(new ErrorHandler(error.message, 500));
  }
});

export const getOrderDetailsAdmin = CatchAsyncError(async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id))
      return next(new ErrorHandler("Invalid order ID", 400));

    const order = await Order.findById(id)
      .populate("userId", "name email phone role")
      .populate("items")
      .populate(
        "referralId",
        "referrerId referrerRole referredUserId referredRole"
      );

    if (!order) return next(new ErrorHandler("Order not found", 404));

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(new ErrorHandler(error.message, 500));
  }
});

export const updateOrderStatusAdmin = CatchAsyncError(
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!mongoose.Types.ObjectId.isValid(id))
        return next(new ErrorHandler("Invalid order ID", 400));

      const allowedStatuses = [
        "CREATED",
        "CONFIRMED",
        "PACKED",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "CANCELLED",
        "RETURN_REQUESTED",
        "RETURNED",
      ];

      if (!status || !allowedStatuses.includes(status)) {
        return next(new ErrorHandler("Invalid or missing status", 400));
      }

      const order = await Order.findById(id);
      if (!order) return next(new ErrorHandler("Order not found", 404));

      order.orderStatus = status;
      await order.save();

      res.status(200).json({
        success: true,
        message: `Order status updated to ${status}`,
        order,
      });
    } catch (error) {
      next(new ErrorHandler(error.message, 500));
    }
  }
);

export const softDeleteOrder = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const order = await Order.findById(id);
  if (!order) return next(new ErrorHandler("Order not found", 404));

  if (order.isDeleted)
    return next(new ErrorHandler("Order is already soft-deleted", 400));

  order.isDeleted = true;
  order.deletedAt = new Date();
  await order.save();

  res.status(200).json({
    success: true,
    message: "Order soft-deleted successfully",
    orderId: order._id,
  });
});

export const restoreOrder = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const order = await Order.findById(id);
  if (!order) return next(new ErrorHandler("Order not found", 404));

  if (!order.isDeleted)
    return next(new ErrorHandler("Order is not deleted", 400));

  order.isDeleted = false;
  order.deletedAt = null;
  await order.save();

  res.status(200).json({
    success: true,
    message: "Order restored successfully",
    orderId: order._id,
  });
});

export const hardDeleteOrder = CatchAsyncError(async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;

    const order = await Order.findById(id).session(session);
    if (!order) return next(new ErrorHandler("Order not found", 404));

    await mongoose
      .model("OrderItem")
      .deleteMany({ orderId: order._id })
      .session(session);

    await mongoose
      .model("CommissionLedger")
      .deleteMany({ orderId: order._id })
      .session(session);

    await mongoose
      .model("Payment")
      .deleteMany({ orderId: order._id })
      .session(session);

    await mongoose
      .model("CODCollection")
      .deleteMany({ orderId: order._id })
      .session(session);

    await order.deleteOne({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: "Order hard-deleted permanently",
      orderId: id,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    next(new ErrorHandler(error.message, 500));
  }
});
