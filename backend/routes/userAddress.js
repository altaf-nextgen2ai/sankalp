import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  createAddress,
  getAddressById,
  getDefaultAddress,
  getMyAddresses,
  restoreAddress,
  setDefaultAddress,
  softDeleteAddress,
  updateAddress,
} from "../controllers/userAddress.js";

const userAddressRouter = express.Router();

userAddressRouter.post("/create", isAuthenticated, createAddress);

userAddressRouter.get("/my-address", isAuthenticated, getMyAddresses);

userAddressRouter.get("/default-address", isAuthenticated, getDefaultAddress);

userAddressRouter.get("/:id", isAuthenticated, getAddressById);

userAddressRouter.put("/update/:id", isAuthenticated, updateAddress);

userAddressRouter.patch("/default/:id", isAuthenticated, setDefaultAddress);

userAddressRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin","user"),
  softDeleteAddress
);

userAddressRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin","user"),
  restoreAddress
);

export default userAddressRouter;
