import express from "express";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import {
  CreateMyBankDetails,
  getAllAgentsForAdmin,
  getMyProfile,
  getSingleAgentForAdmin,
  toggleBankActiveStatus,
  toggleBankBlockStatus,
  updateBankKycStatus,
  updateMyBankDetails,
} from "../controllers/profile.js";

const agentProfileRouter = express.Router();

agentProfileRouter.post(
  "/create-bank-details",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  CreateMyBankDetails
);

agentProfileRouter.put(
  "/update-bank-details",
  isAuthenticated,
  hasRole("agent", "sponsorer"), 
  updateMyBankDetails
);

agentProfileRouter.get(
  "/my-profile",
  isAuthenticated,
  hasRole("agent", "sponsorer"),
  getMyProfile
);

agentProfileRouter.get(
  "/all-agents",
  isAuthenticated,
  hasRole("admin"),
  getAllAgentsForAdmin
);

agentProfileRouter.get(
  "/:id/agent",
  isAuthenticated,
  hasRole("admin"),
  getSingleAgentForAdmin
);

agentProfileRouter.patch(
  "/kyc-status/:id",
  isAuthenticated,
  hasRole("admin"),
  updateBankKycStatus
);

agentProfileRouter.patch(
  "/toggle/:id",
  isAuthenticated,
  hasRole("admin"),
  toggleBankActiveStatus
);

agentProfileRouter.patch(
  "/block/:id",
  isAuthenticated,
  hasRole("admin"),
  toggleBankBlockStatus
);

export default agentProfileRouter;
