import mongoose from "mongoose";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import CommissionLedger from "../models/commissionLedgerModal.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import OrderItem from "../models/order/orderItemModal.js";

// Admin

export const getAllCommissionLedgerAdmin = CatchAsyncError(
  async (req, res, next) => {
    const {
      status,
      beneficiaryRole,
      beneficiaryId,
      orderId,
      startDate,
      endDate,
      page = 1,
      limit = 20,
    } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (beneficiaryRole) filter.beneficiaryRole = beneficiaryRole;
    if (beneficiaryId) filter.beneficiaryId = beneficiaryId;
    if (orderId) filter.orderId = orderId;

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const pageNumber = Number(page);
    const pageSize = Number(limit);
    const skip = (pageNumber - 1) * pageSize;

    const [ledgers, total] = await Promise.all([
      CommissionLedger.find(filter)
        .populate({
          path: "orderId",
          select: "orderNumber orderStatus grandTotal totalAmount",
          populate: {
            path: "items",
            model: "OrderItem",
            select:
              "productName quantity unitPrice finalPrice totalPrice variant",
          },
        })
        .populate("beneficiaryId", "name email phone role")
        .populate("sourceUserId", "name email phone")
        .populate("approvedBy", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageSize),

      CommissionLedger.countDocuments(filter),
    ]);

    /**
     * OPTIONAL: response ko thoda clean & readable banana
     */
    const formattedLedgers = ledgers.map((ledger) => ({
      _id: ledger._id,

      beneficiary: ledger.beneficiaryId,
      beneficiaryRole: ledger.beneficiaryRole,

      commission: {
        rate: ledger.commissionRate,
        amount: ledger.commissionAmount,
        transactionType: ledger.transactionType,
        status: ledger.status,
      },

      order: ledger.orderId
        ? {
            _id: ledger.orderId._id,
            orderNumber: ledger.orderId.orderNumber,
            orderStatus: ledger.orderId.orderStatus,
            grandTotal: ledger.orderId.grandTotal,
            items: ledger.orderId.items.map((item) => ({
              productName: item.productName,
              variant: item.variant,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              finalPrice: item.finalPrice,
              totalPrice: item.totalPrice,
            })),
          }
        : null,

      sourceUser: ledger.sourceUserId,
      approvedBy: ledger.approvedBy,

      createdAt: ledger.createdAt,
    }));

    res.status(200).json({
      success: true,
      page: pageNumber,
      limit: pageSize,
      totalRecords: total,
      totalPages: Math.ceil(total / pageSize),
      ledgers: formattedLedgers,
    });
  }
);

export const getCommissionLedgerByIdAdmin = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ErrorHandler("Invalid commission ledger ID", 400));
    }

    const ledger = await CommissionLedger.findById(id)
      .populate("orderId", "orderNumber orderStatus totalAmount grandTotal")
      .populate("beneficiaryId", "name email phone role")
      .populate("sourceUserId", "name email phone role")
      .populate("approvedBy", "name email role");

    if (!ledger) {
      return next(new ErrorHandler("Commission ledger entry not found", 404));
    }

    res.status(200).json({
      success: true,
      ledger,
    });
  }
);

export const commissionLedgerActionAdmin = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;
    const { action, remarks } = req.body;
    const adminId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ErrorHandler("Invalid commission ledger ID", 400));
    }

    if (!["approve", "reverse"].includes(action)) {
      return next(new ErrorHandler("Invalid action type", 400));
    }

    const ledger = await CommissionLedger.findById(id);

    if (!ledger) {
      return next(new ErrorHandler("Commission ledger not found", 404));
    }

    if (action === "approve") {
      if (ledger.status !== "pending") {
        return next(
          new ErrorHandler("Only pending commissions can be approved", 400)
        );
      }

      ledger.status = "confirmed";
      ledger.approvedBy = adminId;
      ledger.approvedAt = new Date();
      if (remarks) ledger.remarks = remarks;

      await ledger.save();

      return res.status(200).json({
        success: true,
        message: "Commission approved successfully",
        ledger,
      });
    }

    if (action === "reverse") {
      if (ledger.status !== "confirmed") {
        return next(
          new ErrorHandler("Only confirmed commissions can be reversed", 400)
        );
      }

      ledger.status = "reversed";
      ledger.transactionType = "debit";
      ledger.approvedBy = adminId;
      ledger.approvedAt = new Date();
      if (remarks) ledger.remarks = remarks;

      await ledger.save();

      return res.status(200).json({
        success: true,
        message: "Commission reversed successfully",
        ledger,
      });
    }
  }
);

export const softDeleteCommissionLedger = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ErrorHandler("Invalid commission ledger ID", 400));
    }

    const ledger = await CommissionLedger.findById(id);

    if (!ledger) {
      return next(new ErrorHandler("Commission ledger not found", 404));
    }

    if (ledger.isDeleted) {
      return next(new ErrorHandler("Commission ledger already deleted", 400));
    }

    ledger.isDeleted = true;
    ledger.deletedAt = new Date();

    await ledger.save();

    res.status(200).json({
      success: true,
      message: "Commission ledger soft-deleted successfully",
    });
  }
);

export const restoreCommissionLedger = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ErrorHandler("Invalid commission ledger ID", 400));
    }

    const ledger = await CommissionLedger.findOne({
      _id: id,
      isDeleted: true,
    });

    if (!ledger) {
      return next(new ErrorHandler("Deleted commission ledger not found", 404));
    }

    ledger.isDeleted = false;
    ledger.deletedAt = null;

    await ledger.save();

    res.status(200).json({
      success: true,
      message: "Commission ledger restored successfully",
    });
  }
);

export const getCommissionByOrderId = CatchAsyncError(
  async (req, res, next) => {
    const { orderId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return next(new ErrorHandler("Invalid order ID", 400));
    }

    const ledgers = await CommissionLedger.find({ orderId })
      .populate("beneficiaryId", "name email role")
      .populate("sourceUserId", "name email")
      .populate("approvedBy", "name email")
      .sort({ createdAt: -1 });

    if (!ledgers.length) {
      return next(
        new ErrorHandler("No commission entries found for this order", 404)
      );
    }

    res.status(200).json({
      success: true,
      count: ledgers.length,
      data: ledgers,
    });
  }
);

export const getCommissionByBeneficiary = CatchAsyncError(
  async (req, res, next) => {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return next(new ErrorHandler("Invalid user ID", 400));
    }

    const ledgers = await CommissionLedger.find({
      beneficiaryId: userId,
    })
      .populate("orderId", "orderNumber grandTotal")
      .populate("sourceUserId", "name email")
      .populate("approvedBy", "name email")
      .sort({ createdAt: -1 });

    if (!ledgers.length) {
      return next(
        new ErrorHandler("No commission records found for this user", 404)
      );
    }

    res.status(200).json({
      success: true,
      count: ledgers.length,
      data: ledgers,
    });
  }
);

export const getCommissionSummary = CatchAsyncError(async (req, res, next) => {
  const summary = await CommissionLedger.aggregate([
    {
      $group: {
        _id: "$status",
        totalCount: { $sum: 1 },
        totalCommissionAmount: { $sum: "$commissionAmount" },
      },
    },
  ]);

  const formattedSummary = {
    pending: { count: 0, amount: 0 },
    confirmed: { count: 0, amount: 0 },
    reversed: { count: 0, amount: 0 },
  };

  summary.forEach((item) => {
    formattedSummary[item._id] = {
      count: item.totalCount,
      amount: item.totalCommissionAmount,
    };
  });

  res.status(200).json({
    success: true,
    data: formattedSummary,
  });
});

// agent/sponsorer

export const getMyCommissionLedger = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const role = req.user.role;

  if (!["agent", "sponsorer"].includes(role)) {
    return next(
      new ErrorHandler("You are not authorized to view commission data", 403)
    );
  }

  const commissionRateMap = { agent: 2, sponsorer: 5 };

  const {
    status,
    startDate,
    endDate,
    minAmount,
    maxAmount,
    page = 1,
    limit = 20,
  } = req.query;

  const filter = {
    beneficiaryId: userId,
    beneficiaryRole: role,
    commissionRate: commissionRateMap[role],
  };

  if (status) filter.status = status;
  if (startDate || endDate) filter.createdAt = {};
  if (startDate) filter.createdAt.$gte = new Date(startDate);
  if (endDate) filter.createdAt.$lte = new Date(endDate);
  if (minAmount || maxAmount) filter.commissionAmount = {};
  if (minAmount) filter.commissionAmount.$gte = Number(minAmount);
  if (maxAmount) filter.commissionAmount.$lte = Number(maxAmount);

  const skip = (Number(page) - 1) * Number(limit);

  const [ledgers, totalRecords] = await Promise.all([
    CommissionLedger.find(filter)
      .populate("orderId", "orderNumber grandTotal createdAt")
      .populate("sourceUserId", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    CommissionLedger.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    role,
    commissionRate: commissionRateMap[role],
    count: ledgers.length,
    page: Number(page),
    totalPages: Math.ceil(totalRecords / Number(limit)),
    totalRecords,
    data: ledgers,
  });
});

export const getMyCommissionById = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user._id;
  const userRole = req.user.role;

  if (!["agent", "sponsorer"].includes(userRole)) {
    return next(
      new ErrorHandler("Unauthorized role for commission access", 403)
    );
  }

  const commission = await CommissionLedger.findOne({
    _id: id,
    beneficiaryId: userId,
    beneficiaryRole: userRole,
  })
    .populate("orderId", "orderNumber orderStatus grandTotal createdAt")
    .populate("sourceUserId", "name phone email")
    .populate("referralId", "code level")
    .lean();

  if (!commission) {
    return next(new ErrorHandler("Commission record not found", 404));
  }

  let items = [];
  if (commission.orderId) {
    const orderItems = await OrderItem.find({ orderId: commission.orderId._id })
      .select("productName quantity finalPrice totalPrice media variant")
      .lean();

    items = orderItems.map((item) => ({
      name: item.productName && item.productName.english,
      quantity: item.quantity,
      price: item.finalPrice,
      totalPrice: item.totalPrice,
      image: item.media && item.media.length ? item.media[0].secure_url : null,
      variant: item.variant || null,
    }));
  }

  // Build response
  const response = {
    ...commission,
    orderDetails: commission.orderId
      ? {
          orderId: commission.orderId._id,
          orderNumber: commission.orderId.orderNumber,
          orderDate: commission.orderId.createdAt,
          orderStatus: commission.orderId.orderStatus,
          orderAmount: commission.orderId.grandTotal,
          items,
        }
      : null,
    sourceUser: commission.sourceUserId
      ? {
          id: commission.sourceUserId._id,
          name: commission.sourceUserId.name,
          email: commission.sourceUserId.email,
          phone: commission.sourceUserId.phone,
        }
      : null,
  };

  res.status(200).json({
    success: true,
    commission: response,
    referral: commission.referralId || null,
  });
});
