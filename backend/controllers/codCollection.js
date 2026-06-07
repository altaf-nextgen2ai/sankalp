import mongoose from "mongoose";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import CODCollection from "../models/order/codCollectionModal.js";

export const createCODCollection = CatchAsyncError(async (req, res, next) => {
  const collectedBy = req.user._id;
  const {
    orderId,
    userId,
    amountCollected,
    discountCollected = 0,
    grandTotalCollected,
    notes,
  } = req.body;

  if (!orderId) return next(new ErrorHandler("orderId is required", 400));
  if (!userId) return next(new ErrorHandler("userId is required", 400));
  if (amountCollected === undefined)
    return next(new ErrorHandler("amountCollected is required", 400));
  if (grandTotalCollected === undefined)
    return next(new ErrorHandler("grandTotalCollected is required", 400));

  const collection = await CODCollection.create({
    orderId,
    userId,
    collectedBy,
    amountCollected,
    discountCollected,
    grandTotalCollected,
    collectionStatus: "PENDING",
    notes,
  });

  res.status(201).json({
    success: true,
    message: "COD collection record created successfully",
    collection,
  });
});

export const updateCODCollection = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const collectedBy = req.user._id;
  const {
    amountCollected,
    discountCollected,
    grandTotalCollected,
    collectionStatus,
    notes,
  } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id))
    return next(new ErrorHandler("Invalid COD collection ID", 400));

  const collection = await CODCollection.findById(id);
  if (!collection)
    return next(new ErrorHandler("COD collection not found", 404));

  if (amountCollected !== undefined)
    collection.amountCollected = amountCollected;
  if (discountCollected !== undefined)
    collection.discountCollected = discountCollected;
  if (grandTotalCollected !== undefined)
    collection.grandTotalCollected = grandTotalCollected;
  if (collectionStatus) collection.collectionStatus = collectionStatus;
  if (notes) collection.notes = notes;

  collection.collectedBy = collectedBy;

  await collection.save();

  res.status(200).json({
    success: true,
    message: "COD collection record updated successfully",
    collection,
  });
});

export const getAllCODCollections = CatchAsyncError(async (req, res, next) => {
  const { page = 1, limit = 20, status, userId, collectedBy } = req.query;

  const query = {};
  if (status) query.collectionStatus = status;
  if (userId) query.userId = userId;
  if (collectedBy) query.collectedBy = collectedBy;

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [collections, total] = await Promise.all([
    CODCollection.find(query)
      .populate("orderId", "orderNumber totalAmount grandTotal")
      .populate("userId", "name email phone")
      .populate("collectedBy", "name email phone")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    CODCollection.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    total,
    page: parseInt(page),
    limit: parseInt(limit),
    collections,
  });
});

export const getCODCollectionById = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id))
    return next(new ErrorHandler("Invalid COD collection ID", 400));

  const collection = await CODCollection.findById(id)
    .populate("orderId", "orderNumber totalAmount grandTotal")
    .populate("userId", "name email phone")
    .populate("collectedBy", "name email phone");

  if (!collection)
    return next(new ErrorHandler("COD collection not found", 404));

  res.status(200).json({
    success: true,
    collection,
  });
});

export const updateCODCollectionStatus = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;
    const { status } = req.body;
    const adminId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ErrorHandler("Invalid COD collection ID", 400));
    }

    if (!status) {
      return next(new ErrorHandler("Status is required", 400));
    }

    const allowedStatuses = ["PENDING", "COLLECTED", "REMITTED", "FAILED"];
    if (!allowedStatuses.includes(status)) {
      return next(new ErrorHandler("Invalid collection status", 400));
    }

    const collection = await CODCollection.findById(id);
    if (!collection) {
      return next(new ErrorHandler("COD collection not found", 404));
    }

    if (collection.isDeleted) {
      return next(new ErrorHandler("Cannot update deleted collection", 400));
    }

    const currentStatus = collection.collectionStatus;

    /* ----------- STATE MACHINE VALIDATION ----------- */
    const validTransitions = {
      PENDING: ["COLLECTED", "FAILED"],
      COLLECTED: ["REMITTED"],
      REMITTED: [],
      FAILED: [],
    };

    if (!validTransitions[currentStatus].includes(status)) {
      return next(
        new ErrorHandler(
          `Invalid status transition from ${currentStatus} to ${status}`,
          400
        )
      );
    }

    /* ----------- APPLY STATUS ----------- */
    collection.collectionStatus = status;
    collection.collectedBy = adminId;

    if (status === "COLLECTED") {
      collection.collectedAt = new Date();
    }

    if (status === "REMITTED") {
      if (!collection.collectedAt) {
        return next(
          new ErrorHandler(
            "Collection must be COLLECTED before REMITTED",
            400
          )
        );
      }
      collection.remittedAt = new Date();
    }

    if (status === "FAILED") {
      collection.metadata = {
        ...collection.metadata,
        failedAt: new Date(),
      };
    }

    await collection.save();

    res.status(200).json({
      success: true,
      message: "COD collection status updated successfully",
      collection,
    });
  }
);

export const softDeleteCODCollection = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id))
      return next(new ErrorHandler("Invalid COD collection ID", 400));

    const collection = await CODCollection.findById(id);
    if (!collection)
      return next(new ErrorHandler("COD collection not found", 404));

    if (collection.isDeleted)
      return next(new ErrorHandler("COD collection already deleted", 400));

    collection.isDeleted = true;
    collection.deletedAt = new Date();

    await collection.save();

    res.status(200).json({
      success: true,
      message: "COD collection soft-deleted successfully",
      collection,
    });
  }
);

export const restoreCODCollection = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id))
    return next(new ErrorHandler("Invalid COD collection ID", 400));

  const collection = await CODCollection.findById(id);
  if (!collection)
    return next(new ErrorHandler("COD collection not found", 404));

  if (!collection.isDeleted)
    return next(new ErrorHandler("COD collection is not deleted", 400));

  collection.isDeleted = false;
  collection.deletedAt = null;

  await collection.save();

  res.status(200).json({
    success: true,
    message: "COD collection restored successfully",
    collection,
  });
});

export const getCODCollectionsStatusSummary = CatchAsyncError(
  async (req, res, next) => {
    const summary = await CODCollection.aggregate([
      {
        $group: {
          _id: "$collectionStatus",
          count: { $sum: 1 },
          totalAmountCollected: { $sum: "$amountCollected" },
          totalDiscountCollected: { $sum: "$discountCollected" },
          totalGrandTotalCollected: { $sum: "$grandTotalCollected" },
        },
      },
      {
        $project: {
          status: "$_id",
          count: 1,
          totalAmountCollected: 1,
          totalDiscountCollected: 1,
          totalGrandTotalCollected: 1,
          _id: 0,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      summary,
    });
  }
);

export const getCODCollectionsByDateRange = CatchAsyncError(
  async (req, res, next) => {
    const { start, end } = req.query;

    if (!start || !end)
      return next(new ErrorHandler("Start and end dates are required", 400));

    const startDate = new Date(start);
    const endDate = new Date(end);
    endDate.setHours(23, 59, 59, 999);

    const collections = await CODCollection.find({
      createdAt: { $gte: startDate, $lte: endDate },
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: collections.length,
      collections,
    });
  }
);
