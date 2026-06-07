import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import UserAddress from "../models/order/userAddressModal.js";
import ErrorHandler from "../utils/ErrorHandler.js";

export const createAddress = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;

  const {
    name,
    phone,
    addressLine1,
    addressLine2,
    city,
    state,
    country,
    pinCode,
    landmark,
    type,
  } = req.body;

  if (!name) return next(new ErrorHandler("Name is required", 400));

  if (!phone) return next(new ErrorHandler("Phone number is required", 400));

  if (!addressLine1)
    return next(new ErrorHandler("Address Line 1 is required", 400));

  if (!city) return next(new ErrorHandler("City is required", 400));

  if (!state) return next(new ErrorHandler("State is required", 400));

  if (!pinCode) return next(new ErrorHandler("Pin code is required", 400));

  if (!type) return next(new ErrorHandler("Address type is required", 400));

  const addressCount = await UserAddress.countDocuments({ userId });
  const makeDefault = addressCount === 0;

  if (makeDefault) {
    await UserAddress.updateMany(
      { userId, isDefault: true },
      { $set: { isDefault: false } }
    );
  }

  const address = await UserAddress.create({
    userId,
    name,
    phone,
    addressLine1,
    addressLine2,
    city,
    state,
    country: country || "India",
    pinCode,
    landmark,
    type,
    isDefault: makeDefault,
  });

  res.status(201).json({
    success: true,
    message: "Address created successfully",
    address,
  });
});

export const updateAddress = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const addressId = req.params.id;

  const {
    name,
    phone,
    addressLine1,
    addressLine2,
    city,
    state,
    country,
    pinCode,
    landmark,
    type,
  } = req.body;

  const address = await UserAddress.findOne({
    _id: addressId,
    userId,
  });

  if (!address) {
    return next(new ErrorHandler("Address not found or access denied", 404));
  }

  if (!name) return next(new ErrorHandler("name is required", 400));
  if (!phone) return next(new ErrorHandler("phone is required", 400));
  if (!addressLine1)
    return next(new ErrorHandler("addressLine1 is required", 400));
  if (!city) return next(new ErrorHandler("city is required", 400));
  if (!state) return next(new ErrorHandler("state is required", 400));
  if (!pinCode) return next(new ErrorHandler("pinCode is required", 400));

  address.name = name;
  address.phone = phone;
  address.addressLine1 = addressLine1;
  address.addressLine2 = addressLine2;
  address.city = city;
  address.state = state;
  address.country = country || "India";
  address.pinCode = pinCode;
  address.landmark = landmark;
  address.type = type || address.type;

  await address.save();

  res.status(200).json({
    success: true,
    message: "Address updated successfully",
    address,
  });
});

export const getMyAddresses = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;

  const addresses = await UserAddress.find({ userId }).sort({
    isDefault: -1,
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    count: addresses.length,
    addresses,
  });
});

export const getAddressById = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const addressId = req.params.id;

  const address = await UserAddress.findOne({
    _id: addressId,
    userId,
  });

  if (!address) {
    return next(new ErrorHandler("Address not found or access denied", 404));
  }

  res.status(200).json({
    success: true,
    address,
  });
});

export const setDefaultAddress = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const addressId = req.params.id;

  const address = await UserAddress.findOne({
    _id: addressId,
    userId,
  });

  if (!address) {
    return next(new ErrorHandler("Address not found or access denied", 404));
  }

  await UserAddress.updateMany(
    { userId, isDefault: true },
    { $set: { isDefault: false } }
  );

  address.isDefault = true;
  await address.save();

  res.status(200).json({
    success: true,
    message: "Default address updated",
    address,
  });
});

export const softDeleteAddress = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const addressId = req.params.id;

  const address = await UserAddress.findOne({
    _id: addressId,
    userId,
  });

  if (!address) {
    return next(new ErrorHandler("Address not found or access denied", 404));
  }

  address.isDeleted = true;
  address.deletedAt = new Date();
  address.isDefault = false;

  await address.save();

  res.status(200).json({
    success: true,
    message: "Address deleted successfully",
  });
});

export const restoreAddress = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const addressId = req.params.id;

  const address = await UserAddress.findOne({
    _id: addressId,
    userId,
    isDeleted: true,
  });

  if (!address) {
    return next(new ErrorHandler("Address not found or not deleted", 404));
  }

  address.isDeleted = false;
  address.deletedAt = null;

  await address.save();

  res.status(200).json({
    success: true,
    message: "Address restored successfully",
    address,
  });
});

export const getDefaultAddress = CatchAsyncError(async (req, res, next) => {
  const userId = req.user._id;

  const address = await UserAddress.findOne({
    userId,
    isDefault: true,
  });

  if (!address) {
    return next(new ErrorHandler("Default address not found", 404));
  }

  res.status(200).json({
    success: true,
    address,
  });
});
