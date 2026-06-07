import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  addToCart,
  clearCart,
  getMyCart,
  removeFromCart,
  updateCartItemQuantity,
} from "../controllers/cart.js";

const cartRouter = express.Router();

cartRouter.post("/add", isAuthenticated, hasRole("user"), addToCart);

cartRouter.put(
  "/update",
  isAuthenticated,
  hasRole("user"),
  updateCartItemQuantity
);

cartRouter.get("/my-cart", isAuthenticated, hasRole("user"), getMyCart);

cartRouter.patch("/remove/:productId", isAuthenticated, hasRole("user"), removeFromCart);

cartRouter.delete("/clear-all", isAuthenticated, hasRole("user"), clearCart);

export default cartRouter;
