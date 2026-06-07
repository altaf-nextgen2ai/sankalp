import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  blockUnblockReferralCode,
  getMyReferralCode,
  getMyReferralStats,
  getReferralCodeDetails,
  hardDeleteReferralCode,
  listAllReferralCodes,
  restoreReferralCode,
  softDeleteReferralCode,
  toggleReferralCodeActive,
} from "../controllers/referralCode.js";

const referralCodeRouter = express.Router();

referralCodeRouter.get(
  "/my-referral-code",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyReferralCode
);

referralCodeRouter.get(
  "/referral-stats",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyReferralStats
);

referralCodeRouter.get(
  "/all-referralCode",
  isAuthenticated,
  hasRole("admin"),
  listAllReferralCodes
);

referralCodeRouter.get(
  "/:id",
  isAuthenticated,
  hasRole("admin"),
  getReferralCodeDetails
);

referralCodeRouter.patch(
  "/block/:id",
  isAuthenticated,
  hasRole("admin"),
  blockUnblockReferralCode
);

referralCodeRouter.patch(
  "/toggle/:id",
  isAuthenticated,
  hasRole("admin"),
  toggleReferralCodeActive
);

referralCodeRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeleteReferralCode
);

referralCodeRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin"),
  restoreReferralCode
);

referralCodeRouter.patch(
  "/hard-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  hardDeleteReferralCode
);

export default referralCodeRouter;
