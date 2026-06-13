import mongoose from "mongoose";
import Billing from "../models/billingModal.js";
import CommissionLedger from "../models/commissionLedgerModal.js";
import User from "../models/userModal.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import Referral from "../models/refferalModal.js";

export const createBillingAdmin = CatchAsyncError(async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { userId, customer, items, discount = 0, taxAmount = 0, paymentMode, remarks } = req.body;

    if (!customer || !customer.name || !customer.phone || !customer.address)
      return next(new ErrorHandler("Customer name, phone, and address are required", 400));

    let subTotal = 0;
    const formattedItems = items.map((item) => {
      const totalPrice = item.quantity * item.unitPrice;
      subTotal += totalPrice;
      return { ...item, totalPrice };
    });

    const grandTotal = subTotal - discount + taxAmount;

    const billingData = {
      customer,
      items: formattedItems,
      subTotal,
      discount,
      taxAmount,
      grandTotal,
      billNumber: `BILL-${Date.now()}`,
      paymentMode,
      remarks,
      createdBy: req.user._id,
      beneficiaryId: userId || null,
      beneficiaryRole: userId ? "user" : "walk-in"
    };

    const [billing] = await Billing.create([billingData], { session });

    let commissionLedgerIds = [];
    if (userId) {
      const userReferral = await Referral.findOne({ referredUserId: userId, isValid: true });

      if (userReferral) {
        const commissionEntries = [];
        const agentId = userReferral.referrerId;

        const agentCommAmount = (grandTotal * 2) / 100;
        commissionEntries.push({
          sourceUserId: userId,
          beneficiaryRole: "agent",
          beneficiaryId: agentId,
          orderAmount: grandTotal,
          commissionRate: 2,
          commissionAmount: agentCommAmount,
          transactionType: "credit",
          status: "confirmed",
          isBilled: true,
          billId: billing._id,
          orderId: billing._id,
          referralId: userReferral._id,
          walletBalanceBefore: 0,
          walletBalanceAfter: agentCommAmount
        });

        const agentReferral = await Referral.findOne({ referredUserId: agentId, isValid: true });
        if (agentReferral) {
          const sponsorCommAmount = (grandTotal * 5) / 100;
          commissionEntries.push({
            sourceUserId: userId,
            beneficiaryRole: "sponsorer",
            beneficiaryId: agentReferral.referrerId,
            orderAmount: grandTotal,
            commissionRate: 5,
            commissionAmount: sponsorCommAmount,
            transactionType: "credit",
            status: "confirmed",
            isBilled: true,
            billId: billing._id,
            orderId: billing._id,
            referralId: agentReferral._id,
            walletBalanceBefore: 0,
            walletBalanceAfter: sponsorCommAmount
          });
        }

        const ledgers = await CommissionLedger.insertMany(commissionEntries, { session });
        commissionLedgerIds = ledgers.map((l) => l._id);
        
        await Billing.findByIdAndUpdate(billing._id, { commissionLedgerIds }, { session });
      }
    }

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({ success: true, message: "Billing created successfully", billing });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    next(new ErrorHandler(error.message, 500));
  }
});

export const getAllBillingAdmin = CatchAsyncError(async (req, res, next) => {
  const { page = 1, limit = 20, startDate, endDate, paymentMode } = req.query;

  const filter = {};

  if (paymentMode) {
    filter.paymentMode = paymentMode;
  }

  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const bills = await Billing.find(filter)
    .populate("createdBy", "name role")
    .populate({
      path: "commissionLedgerIds",
      select: "beneficiaryRole commissionAmount commissionRate beneficiaryId",
      populate: { path: "beneficiaryId", select: "name role" },
    })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));

  const totalRecords = await Billing.countDocuments(filter);

  // Collect all unique beneficiaryIds from bills to batch-lookup referrals
  const beneficiaryIds = bills
    .map((b) => b.beneficiaryId)
    .filter(Boolean);

  const referralMap = {};
  if (beneficiaryIds.length > 0) {
    const referrals = await Referral.find({
      referredUserId: { $in: beneficiaryIds },
      isValid: true,
    }).populate({ path: "referrerId", select: "name role" });

    referrals.forEach((r) => {
      if (r.referredUserId && r.referrerId) {
        referralMap[r.referredUserId.toString()] = {
          name: r.referrerId.name,
          role: r.referrerId.role,
        };
      }
    });
  }

  const formattedBills = bills.map((bill) => {
    const billObj = bill.toObject();

    // Commission ka breakdown nikal lo
    const agentComm = bill.commissionLedgerIds.find(
      (l) => l.beneficiaryRole === "agent",
    );
    const sponsorComm = bill.commissionLedgerIds.find(
      (l) => l.beneficiaryRole === "sponsorer",
    );

    const refInfo = bill.beneficiaryId
      ? referralMap[bill.beneficiaryId.toString()] || null
      : null;

    return {
      ...billObj,
      referrerName: refInfo ? refInfo.name : null,
      referrerRole: refInfo ? refInfo.role : null,
      commissionBreakdown: {
        agent: agentComm
          ? {
              amount: agentComm.commissionAmount,
              rate: agentComm.commissionRate,
              name: agentComm.beneficiaryId?.name,
            }
          : null,
        sponsorer: sponsorComm
          ? {
              amount: sponsorComm.commissionAmount,
              rate: sponsorComm.commissionRate,
              name: sponsorComm.beneficiaryId?.name,
            }
          : null,
      },
    };
  });

  res.status(200).json({
    success: true,
    page: Number(page),
    totalPages: Math.ceil(totalRecords / limit),
    totalRecords,
    bills: formattedBills,
  });
});

export const getSingleBillingAdmin = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const billing = await Billing.findById(id)
    .populate("createdBy", "name role")
    .populate({
      path: "commissionLedgerIds",
      select: "beneficiaryRole commissionAmount commissionRate beneficiaryId",
      populate: { path: "beneficiaryId", select: "name role" },
    });

  if (!billing) {
    return next(new ErrorHandler("Billing record not found", 404));
  }

  // Wahi logic jo all-billing mein use kiya tha, taki response uniform rahe
  const billObj = billing.toObject();

  const agentComm = billing.commissionLedgerIds?.find(
    (l) => l.beneficiaryRole === "agent",
  );
  const sponsorComm = billing.commissionLedgerIds?.find(
    (l) => l.beneficiaryRole === "sponsorer",
  );

  // Fetch referrer info for this bill's beneficiary
  let referrerName = null;
  let referrerRole = null;
  if (billing.beneficiaryId) {
    const referral = await Referral.findOne({
      referredUserId: billing.beneficiaryId,
      isValid: true,
    }).populate({ path: "referrerId", select: "name role" });

    if (referral && referral.referrerId) {
      referrerName = referral.referrerId.name;
      referrerRole = referral.referrerId.role;
    }
  }

  const billingWithBreakdown = {
    ...billObj,
    referrerName,
    referrerRole,
    commissionBreakdown: {
      agent: agentComm
        ? {
            amount: agentComm.commissionAmount,
            rate: agentComm.commissionRate,
            name: agentComm.beneficiaryId?.name,
          }
        : null,
      sponsorer: sponsorComm
        ? {
            amount: sponsorComm.commissionAmount,
            rate: sponsorComm.commissionRate,
            name: sponsorComm.beneficiaryId?.name,
          }
        : null,
    },
  };

  res.status(200).json({
    success: true,
    billing: billingWithBreakdown,
  });
});

export const updateBillingPaymentStatus = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;
    const { paymentStatus } = req.body;

    const allowedStatus = ["pending", "paid", "refunded"];

    if (!paymentStatus || !allowedStatus.includes(paymentStatus)) {
      return next(new ErrorHandler("Invalid payment status", 400));
    }

    const bill = await Billing.findById(id);

    if (!bill) {
      return next(new ErrorHandler("Billing record not found", 404));
    }

    if (bill.isDeleted) {
      return next(new ErrorHandler("Deleted billing cannot be updated", 400));
    }

    bill.paymentStatus = paymentStatus;
    await bill.save();

    res.status(200).json({
      success: true,
      message: `Payment status updated to ${paymentStatus}`,
      bill,
    });
  },
);

export const approveBillingAdmin = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const billing = await Billing.findById(id);

  if (!billing) return next(new ErrorHandler("Billing record not found", 404));

  if (billing.status !== "finalized") {
    return next(new ErrorHandler("Only finalized bills can be approved", 400));
  }

  billing.status = "approved";
  billing.approvedBy = req.user._id;
  billing.approvedAt = new Date();

  await billing.save();

  res.status(200).json({
    success: true,
    message: "Billing approved successfully",
    billing,
  });
});

export const softDeleteBillingAdmin = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;

    const billing = await Billing.findById(id);

    if (!billing)
      return next(new ErrorHandler("Billing record not found", 404));

    if (billing.isDeleted) {
      return next(new ErrorHandler("Billing already deleted", 400));
    }

    billing.isDeleted = true;
    billing.deletedAt = new Date();

    await billing.save();

    res.status(200).json({
      success: true,
      message: "Billing soft-deleted successfully",
    });
  },
);

export const restoreBillingAdmin = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const billing = await Billing.findOne({ _id: id }).setOptions({
    withDeleted: true,
  });

  if (!billing) return next(new ErrorHandler("Billing record not found", 404));

  if (!billing.isDeleted)
    return next(new ErrorHandler("Billing is not deleted", 400));

  billing.isDeleted = false;
  billing.deletedAt = null;

  await billing.save();

  res.status(200).json({
    success: true,
    message: "Billing restored successfully",
  });
});

// agent / sponsorer

export const getMyBillings = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const role = req.user.role;

  if (!["agent", "sponsorer"].includes(role)) {
    return next(new ErrorHandler("Access denied", 403));
  }

  const { startDate, endDate, paymentStatus, page = 1, limit = 20 } = req.query;

  const filter = {
    beneficiaryId: userId,
    beneficiaryRole: role,
  };

  if (paymentStatus) {
    filter.paymentStatus = paymentStatus;
  }

  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const bills = await Billing.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));

  const total = await Billing.countDocuments(filter);

  res.status(200).json({
    success: true,
    page: Number(page),
    totalPages: Math.ceil(total / limit),
    totalRecords: total,
    bills,
  });
});

export const getMyBillingById = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const role = req.user.role;
  const { id } = req.params;

  if (!["agent", "sponsorer"].includes(role)) {
    return next(new ErrorHandler("Access denied", 403));
  }

  const billing = await Billing.findOne({
    _id: id,
    beneficiaryId: userId,
    beneficiaryRole: role,
  });

  if (!billing) {
    return next(new ErrorHandler("Billing record not found", 404));
  }

  res.status(200).json({
    success: true,
    billing,
  });
});

export const getMyBillingSummary = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const role = req.user.role;

  if (!["agent", "sponsorer"].includes(role)) {
    return next(new ErrorHandler("Access denied", 403));
  }

  const summary = await Billing.aggregate([
    {
      $match: {
        beneficiaryId: userId,
        beneficiaryRole: role,
        isDeleted: false,
      },
    },
    {
      $group: {
        _id: "$paymentStatus",
        totalBills: { $sum: 1 },
        totalSubTotal: { $sum: "$subTotal" },
        totalGrandTotal: { $sum: "$grandTotal" },
      },
    },
  ]);

  const totals = {
    pending: { totalBills: 0, totalSubTotal: 0, totalGrandTotal: 0 },
    paid: { totalBills: 0, totalSubTotal: 0, totalGrandTotal: 0 },
    refunded: { totalBills: 0, totalSubTotal: 0, totalGrandTotal: 0 },
  };

  summary.forEach((s) => {
    if (totals[s._id]) {
      totals[s._id] = {
        totalBills: s.totalBills,
        totalSubTotal: s.totalSubTotal,
        totalGrandTotal: s.totalGrandTotal,
      };
    }
  });

  res.status(200).json({
    success: true,
    role,
    summary: totals,
  });
});
