import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  getAllPaymentsAdmin,
  getMyPaymentById,
  getMyPayments,
  getPaymentByIdAdmin,
  getPaymentsByUserAdmin,
  restorePayment,
  softDeletePayment,
  updatePaymentDetailsAdmin,
  updatePaymentStatusAdmin,
} from "../controllers/payment.js";

const paymentRouter = express.Router();

paymentRouter.get("/my-payments", isAuthenticated, getMyPayments);

paymentRouter.get(
  "/all-payments",
  isAuthenticated,
  hasRole("admin"),
  getAllPaymentsAdmin
);

paymentRouter.get("/:id", isAuthenticated, getMyPaymentById);

paymentRouter.get(
  "/admin/:id",
  isAuthenticated,
  hasRole("admin"),
  getPaymentByIdAdmin
);

paymentRouter.patch(
  "/status/:id",
  isAuthenticated,
  hasRole("admin"),
  updatePaymentStatusAdmin
);

paymentRouter.patch(
  "/detail/:id",
  isAuthenticated,
  hasRole("admin"),
  updatePaymentDetailsAdmin
);

paymentRouter.patch(
  "/user/:userId",
  isAuthenticated,
  hasRole("admin"),
  getPaymentsByUserAdmin
);

paymentRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeletePayment
);

paymentRouter.patch(
  "/hard-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  restorePayment
);

export default paymentRouter;
