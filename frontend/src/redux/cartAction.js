import axiosInstance from "../utils/axiosInstance";
import {
  clearCart,
  setCart,
  setError,
  setLoading,
  updateQuantity,
  removeItem,
} from "./cartSlice";

const mapAddCartItems = (items) =>
  items.map((i) => ({
    productId: i.product ? String(i.product) : "unknown",
    name: i.name,
    price: i.discountPrice || i.price,
    quantity: i.quantity,
    image: i.image,
  }));

const mapMyCartItems = (items) =>
  items.map((i) => ({
    productId: i.productId,
    productName: i.productName,
    variant: i.variant || null,
    quantity: i.quantity,
    unitPrice: i.unitPrice,
    discountPrice: i.discountPrice || 0,
    finalPrice: i.finalPrice || i.discountPrice || i.unitPrice,
    totalPrice: (i.finalPrice || i.discountPrice || i.unitPrice) * i.quantity,
    media: i.media || [i.image],
    metaSnapshot: {
      slug: i.metaSnapshot?.slug || null,
      category: i.metaSnapshot?.category || null,
      brand: i.metaSnapshot?.brand || null,
      specifications: i.metaSnapshot?.specifications || [],
    },
    stock: i.stock ?? 0,
    isAvailable: i.isAvailable ?? true,
  }));

export const fetchCart = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const { data } = await axiosInstance.get("/cart/my-cart");

    if (data.success) {
      dispatch(
        setCart({
          items: mapMyCartItems(data.data.items),
          totalQuantity: data.data.totalQuantity,
          totalPrice: data.data.totalPrice,
        })
      );
    }

    dispatch(setLoading(false));
  } catch (err) {
    dispatch(setError(err?.response?.data?.message || "Failed to fetch cart"));
    dispatch(setLoading(false));
  }
};

export const addToCartAsync = (product) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const { data } = await axiosInstance.post("/cart/add", {
      productId: product._id,
      quantity: 1,
    });

    if (data.success) {
      // Backend se updated cart
      const cartItems = mapAddCartItems(data.data.items);

      dispatch(
        setCart({
          items: cartItems,
          totalQuantity: data.data.totalQuantity,
          totalPrice: data.data.totalPrice,
        })
      );
    }

    dispatch(setLoading(false));
  } catch (err) {
    dispatch(setError(err?.response?.data?.message || "Failed to add to cart"));
    dispatch(setLoading(false));
  }
};

// Update Quantity
export const updateCartQuantity = (productId, quantity) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const { data } = await axiosInstance.put("/cart/update", {
      productId,
      quantity,
    });

    if (data.success) {
      dispatch(updateQuantity({ productId: String(productId), quantity }));
    }

    dispatch(setLoading(false));
  } catch (err) {
    dispatch(
      setError(err?.response?.data?.message || "Failed to update quantity")
    );
    dispatch(setLoading(false));
  }
};

// Remove item
export const removeFromCartAPI = (productId) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const { data } = await axiosInstance.patch(`/cart/remove/${productId}`);

    if (data.success) {
      dispatch(removeItem(String(productId)));
    }

    dispatch(setLoading(false));
  } catch (err) {
    dispatch(setError(err?.response?.data?.message || "Failed to remove item"));
    dispatch(setLoading(false));
  }
};

// Clear Cart
export const clearCartAPI = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const { data } = await axiosInstance.delete("/cart/clear-all");

    if (data.success) {
      dispatch(clearCart());
    }

    dispatch(setLoading(false));
  } catch (err) {
    dispatch(setError(err?.response?.data?.message || "Failed to clear cart"));
    dispatch(setLoading(false));
  }
};
