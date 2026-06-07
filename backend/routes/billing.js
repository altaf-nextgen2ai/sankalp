import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  approveBillingAdmin,
  createBillingAdmin,
  getAllBillingAdmin,
  getMyBillingById,
  getMyBillings,
  getMyBillingSummary,
  getSingleBillingAdmin,
  restoreBillingAdmin,
  softDeleteBillingAdmin,
  updateBillingPaymentStatus,
} from "../controllers/billing.js";

const billingRouter = express.Router();

billingRouter.post(
  "/create",
  isAuthenticated,
  hasRole("admin"),
  createBillingAdmin
);

billingRouter.get(
  "/all-billing",
  isAuthenticated,
  hasRole("admin"),
  getAllBillingAdmin
);

billingRouter.get(
  "/my-billing",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyBillings
);

billingRouter.get(
  "/summary",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyBillingSummary
);

billingRouter.get(
  "/agent/:id",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyBillingById
);

billingRouter.get(
  "/admin/:id",
  isAuthenticated,
  hasRole("admin"),
  getSingleBillingAdmin
);

billingRouter.patch(
  "/approve/:id",
  isAuthenticated,
  hasRole("admin"),
  approveBillingAdmin
);

billingRouter.patch(
  "/status/:id",
  isAuthenticated,
  hasRole("admin"),
  updateBillingPaymentStatus
);

billingRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeleteBillingAdmin
);

billingRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin"),
  restoreBillingAdmin
);

export default billingRouter;
