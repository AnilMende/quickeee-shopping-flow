
export function calculateCouponDiscount(coupon, subtotal) {
  if (!coupon || subtotal < coupon.minOrder) {
    return 0;
  }

  if (coupon.type === "flat") {
    return Math.min(coupon.value, subtotal);
  }

  if (coupon.type === "percentage") {
    const discount = (subtotal * coupon.value) / 100;

    return Math.min(
      discount,
      coupon.maxDiscount ?? Infinity,
      subtotal
    );
  }

  return 0;
}

export function calculateCartTotals(
  items,
  appliedCoupon = null
) {
  const totalMRP = items.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const productDiscount = totalMRP - subtotal;

  const couponDiscount = calculateCouponDiscount(
    appliedCoupon,
    subtotal
  );

  const deliveryFee =
    subtotal === 0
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
