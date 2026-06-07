import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import Profile from "../models/profileModal.js";
import ReferralCode from "../models/referralCodeModal.js";
import Referral from "../models/refferalModal.js";
import User from "../models/userModal.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import mongoose from "mongoose";

export const getMyReferralCode = CatchAsyncError(async (req, res, next) => {
  const userId = req.user?._id;

  if (!userId) {
    return next(new ErrorHandler("Unauthorized. Please login.", 401));
  }

  const user = await User.findById(userId).select(
    "role isActive isBlocked isDeleted"
  );

  if (!user || user.isDeleted) {
    return next(new ErrorHandler("User not found", 404));
  }

  if (user.isBlocked) {
    return next(new ErrorHandler("Account is blocked", 403));
  }

  if (!user.isActive) {
    return next(new ErrorHandler("Account is not active", 403));
  }

  if (!["sponsorer", "agent"].includes(user.role)) {
    return next(
      new ErrorHandler("You are not allowed to access referral codes", 403)
    );
  }

  const referralCode = await ReferralCode.findOne({
    ownerId: user._id,
    ownerRole: user.role,
  });

  if (!referralCode) {
    return res.status(200).json({
      success: true,
      message: "Referral code not generated yet",
      data: null,
    });
  }

  const isExpired =
    referralCode.expiresAt && referralCode.expiresAt < new Date();

  const isUsageExceeded =
    referralCode.maxUsageAllowed &&
    referralCode.usageCount >= referralCode.maxUsageAllowed;

  return res.status(200).json({
    success: true,
    message: "Referral code fetched successfully",
    data: {
      id: referralCode._id,
      code: referralCode.code,
      referralLink: referralCode.referralLink,

      ownerRole: referralCode.ownerRole,
      targetRole: referralCode.targetRole,

      usageCount: referralCode.usageCount,
      maxUsageAllowed: referralCode.maxUsageAllowed,

      isActive: referralCode.isActive,
      isBlocked: referralCode.isBlocked,
      blockedReason: referralCode.blockedReason,

      expiresAt: referralCode.expiresAt,
      isExpired,
      isUsageExceeded,

      createdAt: referralCode.createdAt,
      updatedAt: referralCode.updatedAt,
    },
  });
});

export const getMyReferralStats = CatchAsyncError(async (req, res, next) => {
  const userId = req.user?._id;

  if (!userId) {
    return next(new ErrorHandler("Unauthorized. Please login.", 401));
  }

  const user = await User.findById(userId).select(
    "role isActive isBlocked isDeleted"
  );

  if (!user || user.isDeleted) {
    return next(new ErrorHandler("User not found", 404));
  }

  if (user.isBlocked) {
    return next(new ErrorHandler("Account is blocked", 403));
  }

  if (!user.isActive) {
    return next(new ErrorHandler("Account is not active", 403));
  }

  if (!["sponsorer", "agent"].includes(user.role)) {
    return next(
      new ErrorHandler("You are not allowed to access referral stats", 403)
    );
  }

  const referralCode = await ReferralCode.findOne({
    ownerId: user._id,
    ownerRole: user.role,
  });

  if (!referralCode) {
    return res.status(200).json({
      success: true,
      message: "Referral code not generated yet",
      data: null,
    });
  }

  const profile = await Profile.findOne({ userId: user._id }).select(
    "commissionRate"
  );

  const commissionRate = profile?.commissionRate || 0;

  const totalReferrals = await Referral.countDocuments({
    referrerId: user._id,
  });

  const validReferrals = await Referral.countDocuments({
    referrerId: user._id,
    isValid: true,
  });

  const invalidReferrals = totalReferrals - validReferrals;

  const totalEarnings = validReferrals * commissionRate;

  const isExpired =
    referralCode.expiresAt && referralCode.expiresAt < new Date();

  const isUsageExceeded =
    referralCode.maxUsageAllowed &&
    referralCode.usageCount >= referralCode.maxUsageAllowed;

  return res.status(200).json({
    success: true,
    message: "Referral stats fetched successfully",
    data: {
      code: referralCode.code,
      ownerRole: referralCode.ownerRole,
      targetRole: referralCode.targetRole,

      usage: {
        usageCount: referralCode.usageCount,
        maxUsageAllowed: referralCode.maxUsageAllowed,
        isUsageExceeded,
      },

      referrals: {
        total: totalReferrals,
        valid: validReferrals,
        invalid: invalidReferrals,
      },

      earnings: {
        commissionRate,
        totalEarnings,
        currency: "INR",
      },

      status: {
        isActive: referralCode.isActive,
        isBlocked: referralCode.isBlocked,
        isExpired,
        expiresAt: referralCode.expiresAt,
      },
    },
  });
});

// admin controllers

export const listAllReferralCodes = CatchAsyncError(async (req, res, next) => {
  const { includeDeleted, includeBlocked, page = 1, limit = 20 } = req.query;

  const filter = {};

  if (includeDeleted !== "true") {
    filter.isDeleted = false; 
  }

  if (includeBlocked !== "true") {
    filter.isBlocked = false;
  }

  const total = await ReferralCode.countDocuments(filter);

  const referralCodes = await ReferralCode.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  return res.status(200).json({
    success: true,
    message: "Referral codes fetched successfully",
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit),
    },
    data: referralCodes,
  });
});

export const getReferralCodeDetails = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid referral code ID", 400));
  }

  const referralCode = await ReferralCode.findById(id);

  if (!referralCode) {
    return next(new ErrorHandler("Referral code not found", 404));
  }

  const isExpired =
    referralCode.expiresAt && referralCode.expiresAt < new Date();
  const isUsageExceeded =
    referralCode.maxUsageAllowed &&
    referralCode.usageCount >= referralCode.maxUsageAllowed;

  return res.status(200).json({
    success: true,
    message: "Referral code details fetched successfully",
    data: {
      id: referralCode._id,
      code: referralCode.code,
      referralLink: referralCode.referralLink,
      ownerId: referralCode.ownerId,
      ownerRole: referralCode.ownerRole,
      targetRole: referralCode.targetRole,
      usageCount: referralCode.usageCount,
      maxUsageAllowed: referralCode.maxUsageAllowed,
      isActive: referralCode.isActive,
      isBlocked: referralCode.isBlocked,
      blockedReason: referralCode.blockedReason,
      isDeleted: referralCode.isDeleted,
      expiresAt: referralCode.expiresAt,
      isExpired,
      isUsageExceeded,
      createdAt: referralCode.createdAt,
      updatedAt: referralCode.updatedAt,
    },
  });
});

export const blockUnblockReferralCode = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const { isBlocked, blockedReason } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid referral code ID", 400));
  }

  const referralCode = await ReferralCode.findById(id);

  if (!referralCode) {
    return next(new ErrorHandler("Referral code not found", 404));
  }

  if (typeof isBlocked !== "boolean") {
    return next(new ErrorHandler("isBlocked must be true or false", 400));
  }

  if (isBlocked && !blockedReason) {
    return next(
      new ErrorHandler("blockedReason is required when blocking referral code", 400)
    );
  }

  referralCode.isBlocked = isBlocked;
  referralCode.blockedReason = isBlocked ? blockedReason : null;

  await referralCode.save();

  return res.status(200).json({
    success: true,
    message: `Referral code has been ${isBlocked ? "blocked" : "unblocked"} successfully`,
    data: {
      id: referralCode._id,
      code: referralCode.code,
      isBlocked: referralCode.isBlocked,
      blockedReason: referralCode.blockedReason,
      isActive: referralCode.isActive,
      updatedAt: referralCode.updatedAt,
    },
  });
});

export const toggleReferralCodeActive = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const { isActive } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid referral code ID", 400));
  }

  const referralCode = await ReferralCode.findById(id);

  if (!referralCode) {
    return next(new ErrorHandler("Referral code not found", 404));
  }

  if (typeof isActive !== "boolean") {
    return next(new ErrorHandler("isActive must be true or false", 400));
  }

  referralCode.isActive = isActive;

  await referralCode.save();

  return res.status(200).json({
    success: true,
    message: `Referral code has been ${isActive ? "activated" : "deactivated"} successfully`,
    data: {
      id: referralCode._id,
      code: referralCode.code,
      isActive: referralCode.isActive,
      isBlocked: referralCode.isBlocked,
      blockedReason: referralCode.blockedReason,
      updatedAt: referralCode.updatedAt,
    },
  });
});

export const softDeleteReferralCode = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid referral code ID", 400));
  }

  const referralCode = await ReferralCode.findById(id);

  if (!referralCode) {
    return next(new ErrorHandler("Referral code not found", 404));
  }

  if (referralCode.isDeleted) {
    return next(new ErrorHandler("Referral code already deleted", 400));
  }

  referralCode.isDeleted = true;
  referralCode.deletedAt = new Date();

  await referralCode.save();

  return res.status(200).json({
    success: true,
    message: "Referral code soft-deleted successfully",
    data: {
      id: referralCode._id,
      code: referralCode.code,
      isDeleted: referralCode.isDeleted,
      deletedAt: referralCode.deletedAt,
      isActive: referralCode.isActive,
      isBlocked: referralCode.isBlocked,
      blockedReason: referralCode.blockedReason,
    },
  });
});

export const restoreReferralCode = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid referral code ID", 400));
  }

  const referralCode = await ReferralCode.findOne({ _id: id, isDeleted: true });

  if (!referralCode) {
    return next(new ErrorHandler("Referral code not found or not deleted", 404));
  }

  referralCode.isDeleted = false;
  referralCode.deletedAt = null;

  await referralCode.save();

  return res.status(200).json({
    success: true,
    message: "Referral code restored successfully",
    data: {
      id: referralCode._id,
      code: referralCode.code,
      isDeleted: referralCode.isDeleted,
      deletedAt: referralCode.deletedAt,
      isActive: referralCode.isActive,
      isBlocked: referralCode.isBlocked,
      blockedReason: referralCode.blockedReason,
    },
  });
});

export const hardDeleteReferralCode = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid referral code ID", 400));
  }

  const referralCode = await ReferralCode.findById(id);

  if (!referralCode) {
    return next(new ErrorHandler("Referral code not found", 404));
  }

  await referralCode.deleteOne(); 

  return res.status(200).json({
    success: true,
    message: "Referral code permanently deleted",
    data: {
      id: referralCode._id,
      code: referralCode.code,
    },
  });
});

