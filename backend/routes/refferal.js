import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  adminGetReferredUserDetails,
  getAllReferrals,
  getMyReferrals,
  getMyReferrer,
  getReferralById,
  getReferralStats,
  getReferredUserDetails,
  hardDeleteReferral,
  restoreReferral,
  softDeleteReferral,
  updateReferralValidity,
} from "../controllers/refferal.js";

const referralRouter = express.Router();

referralRouter.get(
  "/my-referrals",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyReferrals
);

referralRouter.get(
  "/my-referrer",
  isAuthenticated,
  hasRole("user"),
  getMyReferrer
);

referralRouter.get(
  "/all-referrals",
  isAuthenticated,
  hasRole("admin"),
  getAllReferrals
);

referralRouter.get(
  "/referral-stats",
  isAuthenticated,
  hasRole("admin"),
  getReferralStats
);

referralRouter.get(
  "/details/:userId",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getReferredUserDetails
);

referralRouter.get(
  "/details-admin/:userId",
  isAuthenticated,
  hasRole("admin"),
  adminGetReferredUserDetails
);

referralRouter.get(
  "/admin/:id",
  isAuthenticated,
  hasRole("admin"),
  getReferralById
);

referralRouter.patch(
  "/validity/:id",
  isAuthenticated,
  hasRole("admin"),
  updateReferralValidity
);

referralRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeleteReferral
);

referralRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin"),
  restoreReferral
);

referralRouter.delete(
  "/hard-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  hardDeleteReferral
);

export default referralRouter;
