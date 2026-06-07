import mongoose from "mongoose";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import Profile from "../models/profileModal.js";
import User from "../models/userModal.js";

export const CreateMyBankDetails = CatchAsyncError(async (req, res, next) => {
  const {
    accountHolderName,
    accountNumber,
    bankName,
    branchName,
    ifscCode,
    upiId,
  } = req.body;

  if (!accountHolderName)
    return next(new ErrorHandler("Account holder name is required.", 400));
  if (!accountNumber)
    return next(new ErrorHandler("Account number is required.", 400));
  if (!bankName) return next(new ErrorHandler("Bank name is required.", 400));
  if (!ifscCode) return next(new ErrorHandler("IFSC code is required.", 400));

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user._id;

    let profile = await Profile.findOne({ userId }).session(session);

    if (!profile) {
      const [createdProfile] = await Profile.create(
        [
          {
            userId,
            bankDetails: {
              accountHolderName,
              accountNumber,
              bankName,
              branchName,
              ifscCode,
              upiId,
            },
            kycStatus: "pending",
            isActive: false,
          },
        ],
        { session }
      );

      profile = createdProfile;
    } else {
      profile.bankDetails = {
        accountHolderName,
        accountNumber,
        bankName,
        branchName,
        ifscCode,
        upiId,
      };
      profile.kycStatus = "pending";
      profile.isActive = false;

      await profile.save({ session });
    }

    await session.commitTransaction();
    session.endSession();

    return res.status(200).json({
      success: true,
      message: "Bank details saved successfully. KYC status set to pending.",
      bankDetails: profile.bankDetails,
      kycStatus: profile.kycStatus,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(new ErrorHandler(error.message || "Server Error", 500));
  }
});

export const updateMyBankDetails = CatchAsyncError(async (req, res, next) => {
  const {
    accountHolderName,
    accountNumber,
    bankName,
    branchName,
    ifscCode,
    upiId,
  } = req.body;

  if (!accountHolderName)
    return next(new ErrorHandler("Account holder name is required.", 400));
  if (!accountNumber)
    return next(new ErrorHandler("Account number is required.", 400));
  if (!bankName) return next(new ErrorHandler("Bank name is required.", 400));
  if (!ifscCode) return next(new ErrorHandler("IFSC code is required.", 400));

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user._id;

    let profile = await Profile.findOne({ userId }).session(session);

    if (!profile) {
      const [createdProfile] = await Profile.create(
        [
          {
            userId,
            bankDetails: {
              accountHolderName,
              accountNumber,
              bankName,
              branchName,
              ifscCode,
              upiId,
            },
            kycStatus: "pending",
            isActive: false,
          },
        ],
        { session }
      );

      profile = createdProfile;
    } else {
      profile.bankDetails = {
        accountHolderName,
        accountNumber,
        bankName,
        branchName,
        ifscCode,
        upiId,
      };
      profile.kycStatus = "pending";
      profile.isActive = false;

      await profile.save({ session });
    }

    await session.commitTransaction();
    session.endSession();

    return res.status(200).json({
      success: true,
      message: "Bank details updated successfully. KYC status set to pending.",
      bankDetails: profile.bankDetails,
      kycStatus: profile.kycStatus,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(new ErrorHandler(error.message || "Server Error", 500));
  }
});

export const getMyProfile = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;

  const profile = await Profile.findOne({ userId });

  if (!profile) {
    return next(new ErrorHandler("Profile not found.", 404));
  }

  res.status(200).json({
    success: true,
    profile: {
      userId: profile.userId,
      code: profile.code,

      /* ================= KYC ================= */
      kycStatus: profile.kycStatus,
      kycRejectedReason: profile.kycRejectedReason,

      /* ================= BANK ================= */
      bankDetails: profile.bankDetails,

      /* ================= COMMISSION ================= */
      commissionRate: profile.commissionRate,
      commissionOverrideByAdmin: profile.commissionOverrideByAdmin,

      /* ================= WALLET ================= */
      wallet: {
        walletBalance: profile.walletBalance,
        pendingCommission: profile.pendingCommission,
        totalCommissionEarned: profile.totalCommissionEarned,
        totalCommissionPaid: profile.totalCommissionPaid,
        lastPayoutAt: profile.lastPayoutAt,
      },

      /* ================= STATUS & RISK ================= */
      payoutHold: profile.payoutHold,
      riskLevel: profile.riskLevel,

      isActive: profile.isActive,
      isBlocked: profile.isBlocked,
      blockedReason: profile.blockedReason,

      /* ================= META ================= */
      approvedAt: profile.approvedAt,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
    },
  });
});

export const getAllAgentsForAdmin = CatchAsyncError(async (req, res, next) => {
  const {
    page = 1,
    limit = 20,
    search,
    role,
    kycStatus,
    isActive,
    isBlocked,
    riskLevel,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = req.query;

  const pageNumber = Math.max(parseInt(page), 1);
  const pageSize = Math.min(parseInt(limit), 100);
  const skip = (pageNumber - 1) * pageSize;

  // --- User Filters ---
  const userMatch = { isDeleted: false };

  if (role && role.trim() !== "") {
    userMatch.role = role;
  }

  if (search && search.trim() !== "") {
    userMatch.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
    ];
  }

  // --- Profile Filters ---
  const profileMatch = {};

  if (kycStatus && kycStatus.trim() !== "") profileMatch.kycStatus = kycStatus;
  if (riskLevel && riskLevel.trim() !== "") profileMatch.riskLevel = riskLevel;

  if (isActive === "true" || isActive === "false") {
    profileMatch.isActive = isActive === "true";
  }

  if (isBlocked === "true" || isBlocked === "false") {
    profileMatch.isBlocked = isBlocked === "true";
  }

  const sortConfig = { [sortBy]: sortOrder === "asc" ? 1 : -1 };

  const aggregationPipeline = [
    { $match: userMatch },
    {
      $lookup: {
        from: "profiles",
        localField: "_id",
        foreignField: "userId",
        as: "profile",
      },
    },
    { $unwind: { path: "$profile", preserveNullAndEmptyArrays: false } },
    Object.keys(profileMatch).length
      ? { $match: profileMatch }
      : { $match: {} },
    {
      $facet: {
        data: [
          { $sort: sortConfig },
          { $skip: skip },
          { $limit: pageSize },
          {
            $project: {
              _id: 1,
              user: {
                _id: "$_id",
                name: "$name",
                email: "$email",
                phone: "$phone",
                role: "$role",
                isActive: "$isActive",
                createdAt: "$createdAt",
              },
              profile: {
                code: "$profile.code",
                commissionRate: "$profile.commissionRate",
                commissionOverrideByAdmin: "$profile.commissionOverrideByAdmin",
                kycStatus: "$profile.kycStatus",
                kycRejectedReason: "$profile.kycRejectedReason",
                riskLevel: "$profile.riskLevel",
                isActive: "$profile.isActive",
                isBlocked: "$profile.isBlocked",
                blockedReason: "$profile.blockedReason",
                bankDetails: "$profile.bankDetails",
                wallet: {
                  walletBalance: "$profile.walletBalance",
                  pendingCommission: "$profile.pendingCommission",
                  totalCommissionEarned: "$profile.totalCommissionEarned",
                  totalCommissionPaid: "$profile.totalCommissionPaid",
                },
                payoutHold: "$profile.payoutHold",
                approvedAt: "$profile.approvedAt",
                createdAt: "$profile.createdAt",
                updatedAt: "$profile.updatedAt",
              },
            },
          },
        ],
        totalCount: [{ $count: "count" }],
      },
    },
  ];

  const result = await User.aggregate(aggregationPipeline);

  const users = result[0].data;
  const total =
    result[0].totalCount.length > 0 ? result[0].totalCount[0].count : 0;

  res.status(200).json({
    success: true,
    pagination: {
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
    users,
  });
});

export const getSingleAgentForAdmin = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ErrorHandler("Invalid user id", 400));
    }

    const agent = await User.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(id),
          isDeleted: false,
        },
      },

      {
        $lookup: {
          from: "profiles",
          localField: "_id",
          foreignField: "userId",
          as: "profile",
        },
      },
      {
        $unwind: {
          path: "$profile",
          preserveNullAndEmptyArrays: false,
        },
      },

      {
        $project: {
          _id: 1,

          user: {
            _id: "$_id",
            name: "$name",
            email: "$email",
            phone: "$phone",
            role: "$role",
            isActive: "$isActive",
            isBlocked: "$isBlocked",
            createdAt: "$createdAt",
          },

          profile: {
            code: "$profile.code",
            commissionRate: "$profile.commissionRate",
            commissionOverrideByAdmin: "$profile.commissionOverrideByAdmin",

            kycStatus: "$profile.kycStatus",
            kycRejectedReason: "$profile.kycRejectedReason",

            riskLevel: "$profile.riskLevel",
            isActive: "$profile.isActive",
            isBlocked: "$profile.isBlocked",
            blockedReason: "$profile.blockedReason",

            bankDetails: "$profile.bankDetails",

            wallet: {
              walletBalance: "$profile.walletBalance",
              pendingCommission: "$profile.pendingCommission",
              totalCommissionEarned: "$profile.totalCommissionEarned",
              totalCommissionPaid: "$profile.totalCommissionPaid",
              lastPayoutAt: "$profile.lastPayoutAt",
            },

            payoutHold: "$profile.payoutHold",
            approvedAt: "$profile.approvedAt",
            createdAt: "$profile.createdAt",
            updatedAt: "$profile.updatedAt",
          },
        },
      },
    ]);

    if (!agent || agent.length === 0) {
      return next(new ErrorHandler("Agent profile not found", 404));
    }

    res.status(200).json({
      success: true,
      agent: agent[0],
    });
  }
);

export const updateBankKycStatus = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const { kycStatus, reason } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid user id", 400));
  }

  if (!["pending", "verified", "rejected"].includes(kycStatus)) {
    return next(
      new ErrorHandler(
        "Invalid kycStatus. Allowed: pending, verified, rejected",
        400
      )
    );
  }

  if (kycStatus === "rejected" && !reason) {
    return next(
      new ErrorHandler("Rejection reason is required when KYC is rejected", 400)
    );
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const user = await User.findOne({
      _id: id,
      isDeleted: false,
    }).session(session);

    if (!user) {
      throw new ErrorHandler("User not found", 404);
    }

    const profile = await Profile.findOne({ userId: id }).session(session);

    if (!profile) {
      throw new ErrorHandler("Profile not found", 404);
    }

    profile.kycStatus = kycStatus;
    profile.kycRejectedReason = kycStatus === "rejected" ? reason : null;

    if (kycStatus === "verified") {
      profile.isActive = true;
      profile.approvedAt = new Date();
    }

    if (kycStatus === "rejected") {
      profile.isActive = false;
    }

    await profile.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: `Bank KYC status updated to ${kycStatus}`,
      data: {
        userId: user._id,
        role: user.role,
        kycStatus: profile.kycStatus,
        isActive: profile.isActive,
        rejectedReason: profile.kycRejectedReason,
        approvedAt: profile.approvedAt,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(error);
  }
});

export const toggleBankActiveStatus = CatchAsyncError(
  async (req, res, next) => {
    const { id } = req.params;
    const { isActive } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ErrorHandler("Invalid user id", 400));
    }

    if (typeof isActive !== "boolean") {
      return next(new ErrorHandler("isActive must be true or false", 400));
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const profile = await Profile.findOne({ userId: id }).session(session);

      if (!profile) {
        throw new ErrorHandler("Profile not found", 404);
      }

      if (profile.kycStatus !== "verified" && isActive === true) {
        throw new ErrorHandler(
          "Cannot activate bank before KYC verification",
          400
        );
      }

      profile.isActive = isActive;

      await profile.save({ session });

      await session.commitTransaction();
      session.endSession();

      res.status(200).json({
        success: true,
        message: `Bank account ${
          isActive ? "activated" : "deactivated"
        } successfully`,
        data: {
          userId: id,
          isActive: profile.isActive,
        },
      });
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      return next(error);
    }
  }
);

export const toggleBankBlockStatus = CatchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const { isBlocked, reason } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid user id", 400));
  }

  if (typeof isBlocked !== "boolean") {
    return next(new ErrorHandler("isBlocked must be true or false", 400));
  }

  if (isBlocked === true && !reason) {
    return next(
      new ErrorHandler(
        "Block reason is required when blocking bank account",
        400
      )
    );
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const profile = await Profile.findOne({ userId: id }).session(session);

    if (!profile) {
      throw new ErrorHandler("Profile not found", 404);
    }

    profile.isBlocked = isBlocked;
    profile.blockedReason = isBlocked ? reason : null;

    if (isBlocked) {
      profile.isActive = false;
    }

    await profile.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: `Bank account ${
        isBlocked ? "blocked" : "unblocked"
      } successfully`,
      data: {
        userId: id,
        isBlocked: profile.isBlocked,
        blockedReason: profile.blockedReason,
        isActive: profile.isActive,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(error);
  }
});
