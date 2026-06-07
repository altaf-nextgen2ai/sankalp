import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import CommissionLedger from "../models/commissionLedgerModal.js";
import OrderItem from "../models/order/orderItemModal.js";
import Profile from "../models/profileModal.js";
import Referral from "../models/refferalModal.js";
import User from "../models/userModal.js";
import ErrorHandler from "../utils/ErrorHandler.js";

export const getMyReferrals = CatchAsyncError(async (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const userId = req.user?._id;
  const role = req.user?.role;

  if (!userId || !role) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  let query = {};
  let populateOptions = [];

  if (role === "sponsorer") {
    query = {
      referrerId: userId,
      referrerRole: "sponsorer",
      referredRole: "agent",
    };
    populateOptions = [{ path: "referredUserId", select: "name email phone" }];
  } else if (role === "agent") {
    query = { referrerId: userId, referrerRole: "agent", referredRole: "user" };
    populateOptions = [
      { path: "referredUserId", select: "name email phone" },
      { path: "referrerId", select: "name email phone" },
    ];
  } else {
    return next(
      new ErrorHandler("You are not allowed to access this data", 403)
    );
  }

  const totalCount = await Referral.countDocuments(query);

  const referrals = await Referral.find(query)
    .populate(populateOptions)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  let response = {
    totalReferred: totalCount,
    referrals: referrals.map((r) => {
      if (role === "sponsorer") {
        return {
          id: r.referredUserId._id,
          name: r.referredUserId.name,
          email: r.referredUserId.email,
          phone: r.referredUserId.phone,
          referralCode: r.referralCode,
          createdAt: r.createdAt,
        };
      } else if (role === "agent") {
        return {
          id: r.referredUserId._id,
          name: r.referredUserId.name,
          email: r.referredUserId.email,
          phone: r.referredUserId.phone,
          referralCode: r.referralCode,
          sponsorer: {
            name: r.referrerId.name,
            email: r.referrerId.email,
          },
          createdAt: r.createdAt,
        };
      }
    }),
    page: parseInt(page),
    limit: parseInt(limit),
  };

  res.status(200).json({
    success: true,
    data: response,
  });
});

export const getMyReferrer = CatchAsyncError(async (req, res, next) => {
  const userId = req.user?._id;

  if (!userId) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  const referral = await Referral.findOne({
    referredUserId: userId,
    referredRole: "user",
    referrerRole: "agent",
  }).populate({
    path: "referrerId",
    select: "name email phone role",
  });

  if (!referral) {
    return res.status(200).json({
      success: true,
      data: null,
      message: "You were not referred by any agent",
    });
  }

  res.status(200).json({
    success: true,
    data: {
      agent: {
        id: referral.referrerId._id,
        name: referral.referrerId.name,
        email: referral.referrerId.email,
        phone: referral.referrerId.phone,
      },
      referralCode: referral.referralCode,
      referredAt: referral.createdAt,
    },
  });
});

export const getReferredUserDetails = CatchAsyncError(
  async (req, res, next) => {
    const loggedInUser = req.user;
    const userId = req.params.userId;
    const { month, year, startDate, endDate } = req.query;

    if (!loggedInUser) {
      return next(new ErrorHandler("Unauthorized", 401));
    }

    const allowedRoles = ["agent", "sponsorer"];
    if (!allowedRoles.includes(loggedInUser.role)) {
      return next(
        new ErrorHandler("You are not allowed to access this resource", 403)
      );
    }

    const referral = await Referral.findOne({
      referrerId: loggedInUser._id,
      referredUserId: userId,
      referrerRole: loggedInUser.role,
      referredRole: "user",
      isValid: true,
    });

    if (!referral) {
      return next(new ErrorHandler("No referral relationship found", 404));
    }

    const referredUser = await User.findById(userId).select("name email phone");

    if (!referredUser) {
      return next(new ErrorHandler("User not found", 404));
    }

    const dateFilter = {};

    if (month && year) {
      const start = new Date(parseInt(year), parseInt(month) - 1, 1);
      const end = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59, 999);
      dateFilter.$gte = start;
      dateFilter.$lte = end;
    } else if (startDate && endDate) {
      dateFilter.$gte = new Date(startDate);
      dateFilter.$lte = new Date(endDate);
    }

    const ledgerQuery = {
      beneficiaryId: loggedInUser._id,
      beneficiaryRole: loggedInUser.role,
      sourceUserId: userId,
      transactionType: "credit",
      status: "confirmed",
    };

    if (Object.keys(dateFilter).length > 0) {
      ledgerQuery.createdAt = dateFilter;
    }

    const ledgerEntries = await CommissionLedger.find(ledgerQuery)
      .populate({
        path: "orderId",
        select: "orderNumber grandTotal orderStatus createdAt",
      })
      .sort({ createdAt: -1 });

    let totalCommission = 0;
    let totalOrderAmount = 0;
    const orders = [];

    for (const entry of ledgerEntries) {
      if (!entry.orderId) continue;

      const orderItems = await OrderItem.find({
        orderId: entry.orderId._id,
      }).select("productName quantity finalPrice totalPrice media variant");

      totalCommission += entry.commissionAmount;
      totalOrderAmount += entry.orderId.grandTotal;

      orders.push({
        orderId: entry.orderId._id,
        orderNumber: entry.orderId.orderNumber,
        orderDate: entry.orderId.createdAt,
        orderStatus: entry.orderId.orderStatus,
        orderAmount: entry.orderId.grandTotal,
        commissionRate: entry.commissionRate,
        commissionAmount: entry.commissionAmount,
        items: orderItems.map((item) => ({
          name: item.productName && item.productName.english,
          quantity: item.quantity,
          price: item.finalPrice,
          totalPrice: item.totalPrice,
          image:
            item.media && item.media.length ? item.media[0].secure_url : null,
          variant: item.variant || null,
        })),
      });
    }

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: referredUser._id,
          name: referredUser.name,
          email: referredUser.email,
          phone: referredUser.phone,
        },
        filters: {
          month: month || null,
          year: year || null,
          startDate: startDate || null,
          endDate: endDate || null,
        },
        orders,
        summary: {
          totalOrders: orders.length,
          totalOrderAmount,
          totalCommission,
        },
      },
    });
  }
);

export const adminGetReferredUserDetails = CatchAsyncError(
  async (req, res, next) => {
    const loggedInUser = req.user;
    const referredUserId = req.params.userId;
    const { beneficiaryId, beneficiaryRole, month, year, startDate, endDate } =
      req.query;

    if (!loggedInUser || loggedInUser.role !== "admin") {
      return next(new ErrorHandler("Unauthorized", 401));
    }

    if (!beneficiaryId) {
      return next(new ErrorHandler("Beneficiary ID is required", 400));
    }

    if (!beneficiaryRole) {
      return next(new ErrorHandler("Beneficiary role is required", 400));
    }

    const allowedRoles = ["agent", "sponsorer"];
    if (!allowedRoles.includes(beneficiaryRole)) {
      return next(new ErrorHandler("Invalid beneficiary role", 400));
    }

    const referral = await Referral.findOne({
      referrerId: beneficiaryId,
      referredUserId,
      referrerRole: beneficiaryRole,
      referredRole: "user",
      isValid: true,
    });

    if (!referral) {
      return next(new ErrorHandler("No referral relationship found", 404));
    }

    const referredUser = await User.findById(referredUserId).select(
      "name email phone"
    );

    if (!referredUser) {
      return next(new ErrorHandler("User not found", 404));
    }

    const dateFilter = {};

    if (month && year) {
      const start = new Date(parseInt(year), parseInt(month) - 1, 1);
      const end = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59, 999);
      dateFilter.$gte = start;
      dateFilter.$lte = end;
    } else if (startDate && endDate) {
      dateFilter.$gte = new Date(startDate);
      dateFilter.$lte = new Date(endDate);
    }

    const ledgerQuery = {
      beneficiaryId,
      beneficiaryRole,
      sourceUserId: referredUserId,
      transactionType: "credit",
      status: "confirmed",
    };

    if (Object.keys(dateFilter).length > 0) {
      ledgerQuery.createdAt = dateFilter;
    }

    const ledgerEntries = await CommissionLedger.find(ledgerQuery)
      .populate({
        path: "orderId",
        select: "orderNumber grandTotal orderStatus createdAt",
      })
      .sort({ createdAt: -1 });

    let totalCommission = 0;
    let totalOrderAmount = 0;
    const orders = [];

    for (const entry of ledgerEntries) {
      if (!entry.orderId) continue;

      const orderItems = await OrderItem.find({
        orderId: entry.orderId._id,
      }).select("productName quantity finalPrice totalPrice media variant");

      totalCommission += entry.commissionAmount;
      totalOrderAmount += entry.orderId.grandTotal;

      orders.push({
        orderId: entry.orderId._id,
        orderNumber: entry.orderId.orderNumber,
        orderDate: entry.orderId.createdAt,
        orderStatus: entry.orderId.orderStatus,
        orderAmount: entry.orderId.grandTotal,
        commissionRate: entry.commissionRate,
        commissionAmount: entry.commissionAmount,
        items: orderItems.map((item) => ({
          name: item.productName && item.productName.english,
          quantity: item.quantity,
          price: item.finalPrice,
          totalPrice: item.totalPrice,
          image:
            item.media && item.media.length
              ? item.media[0].secure_url
              : null,
          variant: item.variant || null,
        })),
      });
    }

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: referredUser._id,
          name: referredUser.name,
          email: referredUser.email,
          phone: referredUser.phone,
        },
        filters: {
          month: month || null,
          year: year || null,
          startDate: startDate || null,
          endDate: endDate || null,
        },
        orders,
        summary: {
          totalOrders: orders.length,
          totalOrderAmount,
          totalCommission,
        },
      },
    });
  }
);

export const getAllReferrals = CatchAsyncError(async (req, res, next) => {
  const {
    page = 1,
    limit = 10,
    isValid
  } = req.query;

  const skip = (page - 1) * limit;

  let baseQuery = {};
  if (isValid !== undefined) baseQuery.isValid = isValid === "true";

  // ✅ 1. Count ONLY sponsors
  const totalSponsors = await Referral.countDocuments({
    ...baseQuery,
    referrerRole: "sponsorer",
    referredRole: "agent",
  });

  // ✅ 2. Fetch sponsor referrals with pagination
  const sponsorReferrals = await Referral.find({
    ...baseQuery,
    referrerRole: "sponsorer",
    referredRole: "agent",
  })
    .populate([
      { path: "referrerId", select: "name email phone role" },
      { path: "referredUserId", select: "name email phone role" },
    ])
    .skip(skip)
    .limit(Number(limit));

  const sponsorMap = new Map();
  const agentMap = new Map();

  // ✅ 3. Build sponsor → agent
  sponsorReferrals.forEach((r) => {
    const sponsorId = r.referrerId._id.toString();

    if (!sponsorMap.has(sponsorId)) {
      sponsorMap.set(sponsorId, {
        id: r.referrerId._id,
        name: r.referrerId.name,
        role: r.referrerId.role,
        referralCode: r.referralCode,
        children: [],
      });
    }

    const agentNode = {
      id: r.referredUserId._id,
      name: r.referredUserId.name,
      role: r.referredUserId.role,
      referralCode: r.referralCode,
      children: [],
    };

    sponsorMap.get(sponsorId).children.push(agentNode);
    agentMap.set(agentNode.id.toString(), agentNode);
  });

  // ✅ 4. Fetch ALL agent → user (only for these agents)
  const agentIds = Array.from(agentMap.keys());

  const agentUserReferrals = await Referral.find({
    ...baseQuery,
    referrerRole: "agent",
    referredRole: "user",
    referrerId: { $in: agentIds },
  })
    .populate([
      { path: "referrerId", select: "name role" },
      { path: "referredUserId", select: "name role" },
    ]);

  agentUserReferrals.forEach((r) => {
    const agentId = r.referrerId._id.toString();

    if (agentMap.has(agentId)) {
      agentMap.get(agentId).children.push({
        id: r.referredUserId._id,
        name: r.referredUserId.name,
        role: r.referredUserId.role,
        referralCode: r.referralCode,
      });
    }
  });

  res.status(200).json({
    success: true,
    page: Number(page),
    limit: Number(limit),
    totalSponsors,
    totalPages: Math.ceil(totalSponsors / limit),
    data: Array.from(sponsorMap.values()),
  });
});


export const getReferralStats = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const role = req.user.role;

  if (!userId || !role) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  const totalReferred = await Referral.countDocuments({
    referrerId: userId,
    isDeleted: false,
    isValid: true,
  });

  const profile = await Profile.findOne({ userId });
  const commissionSnapshot = profile
    ? {
        walletBalance: profile.walletBalance,
        pendingCommission: profile.pendingCommission,
        totalCommissionEarned: profile.totalCommissionEarned,
        totalCommissionPaid: profile.totalCommissionPaid,
      }
    : {
        walletBalance: 0,
        pendingCommission: 0,
        totalCommissionEarned: 0,
        totalCommissionPaid: 0,
      };

  const topReferrers = await Referral.aggregate([
    { $match: { isDeleted: false, isValid: true } },
    { $group: { _id: "$referrerId", totalReferred: { $sum: 1 } } },
    { $sort: { totalReferred: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $project: {
        _id: 0,
        referrerId: "$_id",
        name: "$user.name",
        email: "$user.email",
        totalReferred: 1,
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalReferred,
      commissionSnapshot,
      topReferrers,
    },
  });
});

export const updateReferralValidity = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;
    const { action, reason } = req.body;

    if (!["validate", "invalidate"].includes(action)) {
      return next(
        new ErrorHandler(
          "Invalid action. Must be 'validate' or 'invalidate'.",
          400
        )
      );
    }

    const referral = await Referral.findById(id);

    if (!referral) {
      return next(new ErrorHandler("Referral not found", 404));
    }

    if (action === "validate") {
      referral.isValid = true;
      referral.invalidReason = null;
    } else if (action === "invalidate") {
      referral.isValid = false;
      referral.invalidReason = reason || "Marked invalid by admin";
    }

    await referral.save();

    res.status(200).json({
      success: true,
      message: `Referral has been ${
        action === "validate" ? "validated" : "invalidated"
      } successfully.`,
      referral: {
        id: referral._id,
        referrerId: referral.referrerId,
        referredUserId: referral.referredUserId,
        referralCode: referral.referralCode,
        isValid: referral.isValid,
        invalidReason: referral.invalidReason,
        createdAt: referral.createdAt,
        updatedAt: referral.updatedAt,
      },
    });
  }
);

export const getReferralById = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const referral = await Referral.findById(id).populate([
    { path: "referrerId", select: "name email phone role" },
    { path: "referredUserId", select: "name email phone role" },
  ]);

  if (!referral) {
    return next(new ErrorHandler("Referral not found", 404));
  }

  res.status(200).json({
    success: true,
    referral: {
      id: referral._id,
      referrer: referral.referrerId
        ? {
            id: referral.referrerId._id,
            name: referral.referrerId.name,
            email: referral.referrerId.email,
            phone: referral.referrerId.phone,
            role: referral.referrerId.role,
          }
        : null,
      referredUser: referral.referredUserId
        ? {
            id: referral.referredUserId._id,
            name: referral.referredUserId.name,
            email: referral.referredUserId.email,
            phone: referral.referredUserId.phone,
            role: referral.referredUserId.role,
          }
        : null,
      referralCode: referral.referralCode,
      referrerRole: referral.referrerRole,
      referredRole: referral.referredRole,
      isValid: referral.isValid,
      invalidReason: referral.invalidReason,
      metaSnapshot: referral.metaSnapshot,
      createdAt: referral.createdAt,
      updatedAt: referral.updatedAt,
    },
  });
});

export const softDeleteReferral = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const referral = await Referral.findById(id);
  if (!referral) {
    return next(new ErrorHandler("Referral not found", 404));
  }

  if (referral.isDeleted) {
    return next(new ErrorHandler("Referral is already deleted", 400));
  }

  referral.isDeleted = true;
  referral.deletedAt = new Date();
  await referral.save();

  res.status(200).json({
    success: true,
    message: "Referral soft-deleted successfully",
  });
});

export const restoreReferral = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const referral = await Referral.findOne({
    _id: id,
    isDeleted: true,
  });

  if (!referral) {
    return next(new ErrorHandler("Deleted referral not found", 404));
  }

  referral.isDeleted = false;
  referral.deletedAt = null;
  await referral.save();

  res.status(200).json({
    success: true,
    message: "Referral restored successfully",
  });
});

export const hardDeleteReferral = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const referral = await Referral.findById(id);
  if (!referral) {
    return next(new ErrorHandler("Referral not found", 404));
  }

  await Referral.deleteOne({ _id: id });

  res.status(200).json({
    success: true,
    message: "Referral permanently deleted",
  });
});
