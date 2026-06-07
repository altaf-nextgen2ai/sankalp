import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  createOrderStatusHistory,
  filterStatusHistory,
  getOrderStatusHistory,
  restoreStatusHistory,
  softDeleteStatusHistory,
  updateOrderStatusHistory,
} from "../controllers/orderStatusHistory.js";

const orderStatusHistoryRouter = express.Router();

orderStatusHistoryRouter.post(
  "/create",
  isAuthenticated,
  hasRole("admin"),
  createOrderStatusHistory
);

orderStatusHistoryRouter.get(
  "/all-status-history",
  isAuthenticated,
  hasRole("admin"),
  filterStatusHistory
);

orderStatusHistoryRouter.put(
  "/update/:id",
  isAuthenticated,
  hasRole("admin"),
  updateOrderStatusHistory
);

orderStatusHistoryRouter.get(
  "/:id",
  isAuthenticated,
  hasRole("admin"),
  getOrderStatusHistory
);

orderStatusHistoryRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeleteStatusHistory
);

orderStatusHistoryRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin"),
  restoreStatusHistory
);

export default orderStatusHistoryRouter;
