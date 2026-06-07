import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  createCODCollection,
  getAllCODCollections,
  getCODCollectionById,
  getCODCollectionsByDateRange,
  getCODCollectionsStatusSummary,
  restoreCODCollection,
  softDeleteCODCollection,
  updateCODCollection,
  updateCODCollectionStatus,
} from "../controllers/codCollection.js";

const codCoolectionRouter = express.Router();

codCoolectionRouter.post(
  "/create",
  isAuthenticated,
  hasRole("admin"),
  createCODCollection
);

codCoolectionRouter.get(
  "/all-cod-collections",
  isAuthenticated,
  hasRole("admin"),
  getAllCODCollections
);

codCoolectionRouter.get(
  "/collections-status-summary",
  isAuthenticated,
  hasRole("admin"),
  getCODCollectionsStatusSummary
);

codCoolectionRouter.get(
  "/collections-by-date-range",
  isAuthenticated,
  hasRole("admin"),
  getCODCollectionsByDateRange
);

codCoolectionRouter.get(
  "/:id",
  isAuthenticated,
  hasRole("admin"),
  getCODCollectionById
);

codCoolectionRouter.put(
  "/update/:id",
  isAuthenticated,
  hasRole("admin"),
  updateCODCollection
);

codCoolectionRouter.patch(
  "/status/:id",
  isAuthenticated,
  hasRole("admin"),
  updateCODCollectionStatus
);

codCoolectionRouter.patch(
  "/soft-delete/:id",
  isAuthenticated,
  hasRole("admin"),
  softDeleteCODCollection
);

codCoolectionRouter.patch(
  "/restore/:id",
  isAuthenticated,
  hasRole("admin"),
  restoreCODCollection
);

export default codCoolectionRouter;
