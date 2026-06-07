import mongoose from "mongoose";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import OrderStatusHistory from "../models/order/orderStatusHistoryModal.js";
import Order from "../models/order/orderModal.js";

export const createOrderStatusHistory = CatchAsyncError(
  async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const adminId = req.user._id;
      const { orderId, previousStatus, currentStatus, notes, metadata } =
        req.body;

      if (!orderId) return next(new ErrorHandler("orderId is required", 400));
      if (!previousStatus)
        return next(new ErrorHandler("previousStatus is required", 400));
      if (!currentStatus)
        return next(new ErrorHandler("currentStatus is required", 400));

      const order = await Order.findById(orderId);
      if (!order) return next(new ErrorHandler("Order not found", 404));

      const historyEntry = await OrderStatusHistory.create(
        [
          {
            orderId,
            previousStatus,
            currentStatus,
            changedBy: adminId,
            notes,
            metadata,
          },
        ],
        { session }
      );

      await session.commitTransaction();
      session.endSession();

      res.status(201).json({
        success: true,
        message: "Order status history recorded successfully",
        historyEntry: historyEntry[0],
      });
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      next(new ErrorHandler(error.message, 500));
    }
  }
);

export const updateOrderStatusHistory = CatchAsyncError(
  async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const historyId = req.params.id;
      const { notes, metadata } = req.body;

      const historyEntry = await OrderStatusHistory.findById(historyId).session(
        session
      );
      if (!historyEntry)
        return next(new ErrorHandler("Status history entry not found", 404));

      if (notes !== undefined) historyEntry.notes = notes;
      if (metadata !== undefined) historyEntry.metadata = metadata;

      await historyEntry.save({ session });

      await session.commitTransaction();
      session.endSession();

      res.status(200).json({
        success: true,
        message: "Order status history updated successfully",
        historyEntry,
      });
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      next(new ErrorHandler(error.message, 500));
    }
  }
);

export const getOrderStatusHistory = CatchAsyncError(async (req, res, next) => {
  const orderId = req.params.id;

  const order = await Order.findById(orderId);
  if (!order) return next(new ErrorHandler("Order not found", 404));

  const historyEntries = await OrderStatusHistory.find({ orderId })
    .sort({ createdAt: -1 })
    .populate("changedBy", "name email")
    .lean();

  res.status(200).json({
    success: true,
    orderId,
    historyEntries,
  });
});

export const softDeleteStatusHistory = CatchAsyncError(
  async (req, res, next) => {
    const id = req.params.id;

    const entry = await OrderStatusHistory.findById(id);
    if (!entry)
      return next(new ErrorHandler("Status history entry not found", 404));

    if (entry.isDeleted)
      return next(new ErrorHandler("Entry already deleted", 400));

    entry.isDeleted = true;
    entry.deletedAt = new Date();
    await entry.save();

    res.status(200).json({
      success: true,
      message: "Status history entry soft-deleted successfully",
      entry,
    });
  }
);

export const restoreStatusHistory = CatchAsyncError(async (req, res, next) => {
  const id = req.params.id;

  const entry = await OrderStatusHistory.findById(id);
  if (!entry)
    return next(new ErrorHandler("Status history entry not found", 404));

  if (!entry.isDeleted)
    return next(new ErrorHandler("Entry is not deleted", 400));

  entry.isDeleted = false;
  entry.deletedAt = null;
  await entry.save();

  res.status(200).json({
    success: true,
    message: "Status history entry restored successfully",
    entry,
  });
});

export const filterStatusHistory = CatchAsyncError(async (req, res, next) => {
  const {
    startDate,
    endDate,
    status,
    userId,
    page = 1,
    limit = 20,
  } = req.query;

  const filter = {};

  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  if (status) {
    filter.currentStatus = status;
  }

  if (userId) {
    filter.changedBy = userId;
  }

  const pageNumber = Math.max(parseInt(page, 10), 1);
  const pageSize = Math.min(parseInt(limit, 10), 100); 

  const skip = (pageNumber - 1) * pageSize;

  const totalRecords = await OrderStatusHistory.countDocuments(filter);

  const history = await OrderStatusHistory.find(filter)
    .populate("orderId", "orderNumber userId")
    .populate("changedBy", "name email")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(pageSize);

  res.status(200).json({
    success: true,
    page: pageNumber,
    limit: pageSize,
    totalRecords,
    totalPages: Math.ceil(totalRecords / pageSize),
    count: history.length,
    history,
  });
});

