import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  cancelOrder,
  createOrder,
  getAllOrdersAdmin,
  getCustomerOrderDetails,
  getCustomerOrders,
  getLightweightOrders,
  getOrderDetailsAdmin,
  hardDeleteOrder,
  restoreOrder,
  softDeleteOrder,
  updateOrderStatusAdmin,
} from "../controllers/order.js";

const orderRouter = express.Router();

orderRouter.post("/create", isAuthenticated, createOrder);

orderRouter.get("/my-order", isAuthenticated, getCustomerOrders);

orderRouter.get("/lightweight-all-order", isAuthenticated,hasRole("admin") ,getLightweightOrders);

orderRouter.get(
  "/all-order",
  isAuthenticated,
  hasRole("admin"),
  getAllOrdersAdmin
);

orderRouter.get(
  "/admin/:id",
  isAuthenticated,
  hasRole("admin"),
  getOrderDetailsAdmin
);

orderRouter.patch(
  "/status/:id",
  isAuthenticated,
  hasRole("admin"),
  updateOrderStatusAdmin
);

orderRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeleteOrder
);

orderRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin"),
  restoreOrder
);

orderRouter.delete(
  "/hard-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  hardDeleteOrder
);

orderRouter.get("/:id", isAuthenticated, getCustomerOrderDetails);

orderRouter.patch("/cancel/:id", isAuthenticated, cancelOrder);

export default orderRouter;
