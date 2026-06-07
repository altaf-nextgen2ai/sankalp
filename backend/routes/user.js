import express from "express";
import {
  activateUser,
  adminCreateUser,
  approveKycByAdmin,
  approveUser,
  blockUnblockUser,
  changePassword,
  generateReferralCode,
  generateResetPasswordToken,
  getAgentsAndSponsors,
  getAllUsers,
  getAuditLogs,
  getCurrentUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  registrationUser,
  resetPassword,
  submitKycDocuments,
  updateUserProfile,
} from "../controllers/user.js";
import { hasRole, isAuthenticated } from "../middlewares/auth.js";
import { createUploadMiddleware, upload } from "../utils/multerConfig.js";

const userRouter = express.Router();

const uploadKycDocuments = createUploadMiddleware([
  { name: "aadhar", maxCount: 1 },
  { name: "pan", maxCount: 1 },
  { name: "idProof", maxCount: 1 },
]);

//user api

userRouter.post("/register", registrationUser);

userRouter.post(
  "/admin-create-user",
  isAuthenticated,
  hasRole("admin"),
  adminCreateUser
);

userRouter.post("/activate-user", activateUser);

userRouter.post(
  "/generate-code",
  isAuthenticated,
  hasRole("sponsorer", "agent"),
  generateReferralCode
);

userRouter.post("/login", loginUser);

userRouter.post("/logout", isAuthenticated, logoutUser);

userRouter.post("/refresh-token", refreshAccessToken);

userRouter.post(
  "/submit-docs",
  isAuthenticated,
  uploadKycDocuments,
  submitKycDocuments
);

userRouter.get(
  "/me",
  isAuthenticated,
  hasRole("user", "admin", "agent", "sponsorer"),
  getCurrentUser
);

userRouter.get(
  "/all-agent-sponsorer",
  isAuthenticated,
  hasRole("admin"),
  getAgentsAndSponsors
);

userRouter.post("/generate-reset-token", generateResetPasswordToken);

userRouter.post("/new-password", resetPassword);

userRouter.patch(
  "/edit-profile",
  upload.single("avatar"),
  isAuthenticated,
  updateUserProfile
);

userRouter.patch("/change-password", isAuthenticated, changePassword);

// Admin API

userRouter.get("/all-users", isAuthenticated, hasRole("admin"), getAllUsers);

userRouter.patch(
  "/block-unblock",
  isAuthenticated,
  hasRole("admin"),
  blockUnblockUser
);

userRouter.patch(
  "/approve-user/:id",
  isAuthenticated,
  hasRole("admin"),
  approveUser
);

userRouter.patch(
  "/approve-kyc/:id",
  isAuthenticated,
  hasRole("admin"),
  approveKycByAdmin
);

userRouter.get("/audit-log", isAuthenticated, hasRole("admin"), getAuditLogs);

export default userRouter;
