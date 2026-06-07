import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  commissionLedgerActionAdmin,
  getAllCommissionLedgerAdmin,
  getCommissionByBeneficiary,
  getCommissionByOrderId,
  getCommissionLedgerByIdAdmin,
  getCommissionSummary,
  getMyCommissionById,
  getMyCommissionLedger,
  restoreCommissionLedger,
  softDeleteCommissionLedger,
} from "../controllers/commissionLedger.js";

const commissionLedgerRouter = express.Router();

commissionLedgerRouter.get(
  "/all-commission",
  isAuthenticated,
  hasRole("admin"),
  getAllCommissionLedgerAdmin
);

commissionLedgerRouter.get(
  "/summary",
  isAuthenticated,
  hasRole("admin"),
  getCommissionSummary
);

commissionLedgerRouter.get(
  "/my-commission",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyCommissionLedger
);

commissionLedgerRouter.get(
  "/agent/:id",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyCommissionById
);

commissionLedgerRouter.get(
  "/admin/:id",
  isAuthenticated,
  hasRole("admin"),
  getCommissionLedgerByIdAdmin
);

commissionLedgerRouter.patch(
  "/status/:id",
  isAuthenticated,
  hasRole("admin"),
  commissionLedgerActionAdmin
);

commissionLedgerRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeleteCommissionLedger
);

commissionLedgerRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin"),
  restoreCommissionLedger
);

commissionLedgerRouter.get(
  "/:orderId",
  isAuthenticated,
  hasRole("admin"),
  getCommissionByOrderId
);

commissionLedgerRouter.get(
  "/:userId",
  isAuthenticated,
  hasRole("admin"),
  getCommissionByBeneficiary
);
export default commissionLedgerRouter;
