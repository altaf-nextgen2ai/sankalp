import mongoose from "mongoose";
import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const addressSchema = new mongoose.Schema({
  city: { type: String },
  state: { type: String },
  country: { type: String },
  pinCode: { type: String },
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 8 },
    phone: { type: String, unique: true, sparse: true },
    avatar: { type: String },

    role: {
      type: String,
      enum: ["user", "agent", "sponsorer", "admin", "employee"],
      default: "user",
    },

    isActive: {
      type: Boolean,
      default: false
    },

    isDeleted: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
    language: { type: String, enum: ["Hindi", "English"], default: "English" },

    address: addressSchema,
    googleAuth: { type: Boolean, default: false },

    refreshTokenHash: { type: String },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },

    isTwoFactorEnabled: { type: Boolean, default: false },
    twoFactorMethod: { type: String, enum: ["email", "sms"] },
    twoFactorToken: { type: String },
    twoFactorExpires: { type: Date },
    mfaRecoveryCodes: [{ type: String }],

    isEmailVerified: { type: Boolean, default: false },
    emailVerificationToken: { type: String },
    emailVerificationExpires: { type: Date },
    emailVerificationAttempts: { type: Number, default: 0 },

    failedOTPAttempts: { type: Number, default: 0 },
    passwordChangedAt: { type: Date },
    loginAttempts: { type: Number, default: 0 },
    lockDate: { type: Date },
    lastActive: { type: Date },

    referredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    referralCodeUsed: {
      type: String,
    },

    // kycStatus: {
    //   type: String,
    //   enum: [
    //     "pending",
    //     "initial_verified",
    //     "submitted",
    //     "verified",
    //     "rejected",
    //   ],
    //   default: "pending",
    // },

    // kycDocuments: {
    //   aadhar: {
    //     secure_url: { type: String },
    //     public_id: { type: String },
    //   },
    //   pan: {
    //     secure_url: { type: String },
    //     public_id: { type: String },
    //   },
    //   idProof: {
    //     secure_url: { type: String },
    //     public_id: { type: String },
    //   },
    // },

    kycLocation: {
      city: { type: String },
      state: { type: String },
      country: { type: String },
      pinCode: { type: String },
    },

    verificationMessage: { type: String },
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
  }

  if ((this.role === "agent" || this.role === "sponsorer") && this.isNew) {
    this.isActive = false;
    this.kycStatus = "pending";
    this.verificationMessage =
      "Your account is under verification. Please wait for admin approval.";
  }

  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex");
  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  this.resetPasswordExpires = Date.now() + 10 * 60 * 1000;
  return resetToken;
};

userSchema.methods.createEmailVerificationToken = function () {
  const token = crypto.randomBytes(32).toString("hex");
  this.emailVerificationToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
  this.emailVerificationExpires = Date.now() + 10 * 60 * 1000;
  return token;
};

userSchema.methods.incrementLoginAttempts = function () {
  this.loginAttempts += 1;
  if (this.loginAttempts >= 5) {
    this.lockDate = Date.now() + 30 * 60 * 1000;
  }
};

userSchema.methods.generateAccessToken = async function () {
  return jwt.sign(
    {
      _id: this._id,
      name: this.name,
      email: this.email,
      role: this.role,
      isActive: this.isActive,
      kycStatus: this.kycStatus,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "2h" },
  );
};

userSchema.methods.generateRefreshToken = async function () {
  return jwt.sign(
    { _id: this._id, role: this.role },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "3d" },
  );
};

const User = mongoose.model("User", userSchema);
export default User;
