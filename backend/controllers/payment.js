import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import Order from "../models/order/orderModal.js";
import Payment from "../models/order/paymentModal.js";
import ErrorHandler from "../utils/ErrorHandler.js";

// user route

export const getMyPayments = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const payments = await Payment.find({ userId })
    .populate("orderId", "orderNumber orderStatus grandTotal")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Payment.countDocuments({ userId });

  res.status(200).json({
    success: true,
    page,
    totalPages: Math.ceil(total / limit),
    totalRecords: total,
    payments,
  });
});

export const getMyPaymentById = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const paymentId = req.params.id;

  const payment = await Payment.findOne({
    _id: paymentId,
    userId,
  }).populate("orderId", "orderNumber orderStatus totalAmount grandTotal");

  if (!payment) {
    return next(new ErrorHandler("Payment not found", 404));
  }

  res.status(200).json({
    success: true,
    payment,
  });
});

// admin route

export const getAllPaymentsAdmin = CatchAsyncError(async (req, res, next) => {
  const {
    paymentStatus,
    paymentMode,
    startDate,
    endDate,
    page = 1,
    limit = 20,
  } = req.query;

  const filter = {};

  if (paymentStatus) {
    filter.paymentStatus = paymentStatus;
  }

  if (paymentMode) {
    filter.paymentMode = paymentMode;
  }

  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const payments = await Payment.find(filter)
    .populate("orderId", "orderNumber orderStatus grandTotal")
    .populate("userId", "name email phone")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));

  const total = await Payment.countDocuments(filter);

  res.status(200).json({
    success: true,
    page: Number(page),
    totalPages: Math.ceil(total / limit),
    totalRecords: total,
    payments,
  });
});

export const getPaymentByIdAdmin = CatchAsyncError(async (req, res, next) => {
  const paymentId = req.params.id;

  const payment = await Payment.findById(paymentId)
    .populate("orderId", "orderNumber orderStatus totalAmount grandTotal")
    .populate("userId", "name email phone role");

  if (!payment) {
    return next(new ErrorHandler("Payment not found", 404));
  }

  res.status(200).json({
    success: true,
    payment,
  });
});

export const updatePaymentStatusAdmin = CatchAsyncError(async (req, res, next) => {
  const { paymentStatus } = req.body;
  const paymentId = req.params.id;

  if (!paymentStatus) {
    return next(new ErrorHandler("paymentStatus is required", 400));
  }

  if (!["PENDING", "SUCCESS", "FAILED"].includes(paymentStatus)) {
    return next(new ErrorHandler("Invalid paymentStatus value", 400));
  }

  const payment = await Payment.findById(paymentId);

  if (!payment) {
    return next(new ErrorHandler("Payment not found", 404));
  }

  if (payment.paymentStatus === paymentStatus) {
    return next(
      new ErrorHandler("Payment already has this status", 400)
    );
  }

  payment.paymentStatus = paymentStatus;
  await payment.save();

  await Order.findByIdAndUpdate(payment.orderId, {
    paymentStatus: paymentStatus,
  });

  res.status(200).json({
    success: true,
    message: "Payment status updated successfully",
    payment,
  });
});

export const updatePaymentDetailsAdmin = CatchAsyncError(async (req, res, next) => {
  const paymentId = req.params.id;
  const { transactionId, paymentGateway, metadata } = req.body;

  if (!transactionId && !paymentGateway && !metadata) {
    return next(
      new ErrorHandler("Nothing to update", 400)
    );
  }

  const payment = await Payment.findById(paymentId);

  if (!payment) {
    return next(new ErrorHandler("Payment not found", 404));
  }

  if (transactionId !== undefined) {
    payment.transactionId = transactionId;
  }

  if (paymentGateway !== undefined) {
    payment.paymentGateway = paymentGateway;
  }

  if (metadata !== undefined) {
    payment.metadata = metadata;
  }

  await payment.save();

  res.status(200).json({
    success: true,
    message: "Payment details updated successfully",
    payment,
  });
});

export const getPaymentsByUserAdmin = CatchAsyncError(async (req, res, next) => {
  const { userId } = req.params;
  const { paymentStatus, paymentMode, startDate, endDate, page = 1, limit = 10 } = req.query;

  const filter = { userId };

  if (paymentStatus) {
    filter.paymentStatus = paymentStatus;
  }

  if (paymentMode) {
    filter.paymentMode = paymentMode;
  }

  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [payments, total] = await Promise.all([
    Payment.find(filter)
      .populate("orderId", "orderNumber orderStatus")
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Payment.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: payments.length,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / limit),
    payments,
  });
});

export const softDeletePayment = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const payment = await Payment.findOne({ _id: id });
  if (!payment) {
    return next(new ErrorHandler("Payment not found", 404));
  }

  if (payment.isDeleted) {
    return next(new ErrorHandler("Payment already deleted", 400));
  }

  payment.isDeleted = true;
  payment.deletedAt = new Date();

  await payment.save();

  res.status(200).json({
    success: true,
    message: "Payment soft-deleted successfully",
  });
});

export const restorePayment = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const payment = await Payment.findOne({
    _id: id,
    isDeleted: true,
  });

  if (!payment) {
    return next(new ErrorHandler("Deleted payment not found", 404));
  }

  payment.isDeleted = false;
  payment.deletedAt = null;

  await payment.save();

  res.status(200).json({
    success: true,
    message: "Payment restored successfully",
  });
});



