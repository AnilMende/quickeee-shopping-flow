
export function calculateCartTotals(items, appliedCoupon = null) {
  const totalMRP = items.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const productDiscount = totalMRP - subtotal;

  // Coupon discount will be implemented in Phase 4.
  const couponDiscount = appliedCoupon?.discountAmount ?? 0;

  const deliveryFee = subtotal === 0
    ? 0
    : subtotal > 999
      ? 0
      : 49;

  const payableAmount = Math.max(
    0,
    subtotal - couponDiscount + deliveryFee
  );

  const amountForFreeDelivery = Math.max(
    0,
    1000 - subtotal
  );

  return {
    totalMRP,
    subtotal,
    productDiscount,
    couponDiscount,
    deliveryFee,
    payableAmount,
    amountForFreeDelivery,
  };
}

export function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
