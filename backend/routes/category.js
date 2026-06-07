import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import { createUploadMiddleware } from "../utils/multerConfig.js";
import {
  createCategory,
  getAllCategories,
  getSingleCategory,
  hardDeleteCategory,
  softDeleteCategory,
  toggleCategoryActive,
  updateCategory,
} from "../controllers/category.js";

const categoryRouter = express.Router();

categoryRouter.post(
  "/create-category",
  isAuthenticated,
  hasRole("admin"),
  createUploadMiddleware([{ name: "icon", maxCount: 1 }]),
  createCategory
);

categoryRouter.get(
  "/all-category",
  isAuthenticated,
  hasRole("admin", "user"),
  getAllCategories
);

categoryRouter.put(
  "/update-category/:id",
  isAuthenticated,
  hasRole("admin"),
  createUploadMiddleware([{ name: "icon", maxCount: 1 }]),
  updateCategory
);

categoryRouter.get("/single-category/:id", isAuthenticated, getSingleCategory);

categoryRouter.patch("/toggle/:id", isAuthenticated, toggleCategoryActive);

categoryRouter.patch("/soft-delete/:id", isAuthenticated, softDeleteCategory);

categoryRouter.delete("/hard-delete/:id", isAuthenticated, hardDeleteCategory);

export default categoryRouter;
