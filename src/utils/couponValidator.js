
import coupons from "../data/coupons.js";

export function validateCoupon(code, subtotal) {
  const normalizedCode = code.trim().toUpperCase();

  if (!normalizedCode) {
    return {
      valid: false,
      reason: "Please enter a coupon code.",
    };
  }

  const coupon = coupons.find(
    (item) => item.code === normalizedCode
  );

  if (!coupon) {
    return {
      valid: false,
      reason: "Invalid coupon code. Please try again.",
    };
  }

  // Expiry validation
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiryDate = new Date(
    `${coupon.expiry}T00:00:00`
  );

  if (today > expiryDate) {
    return {
      valid: false,
      reason: "This coupon has expired.",
    };
  }

  // Minimum order validation
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      reason: `Add ₹${(coupon.minOrder - subtotal).toLocaleString("en-IN")} more to unlock this offer.`,
      coupon,
    };
  }

  return {
    valid: true,
    coupon,
    reason: "Coupon applied successfully!",
  };
}
