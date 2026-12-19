
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Tag } from "lucide-react";

import coupons from "../data/coupons";
import { useCart } from "../context/CartContext";
import { calculateCartTotals } from "../utils/priceCalculator";
import { validateCoupon } from "../utils/couponValidator";
import CouponCard from "../components/CouponCard";

function Coupons() {
  const navigate = useNavigate();

  const {
    items,
    appliedCoupon,
    applyCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [message, setMessage] = useState(null);

  const subtotal = calculateCartTotals(items).subtotal;

  const couponStatuses = useMemo(() => {
    return coupons.map((coupon) => {
      const result = validateCoupon(
        coupon.code,
        subtotal
      );

      return {
        coupon,
        available: result.valid,
        reason: result.reason,
      };
    });
  }, [subtotal]);

  const availableCoupons = couponStatuses.filter(
    (item) => item.available
  );

  const unavailableCoupons = couponStatuses.filter(
    (item) => !item.available
  );

  const handleApplyCoupon = (code) => {
    const result = validateCoupon(code, subtotal);

    if (!result.valid) {
      setMessage({
        type: "error",
        text: result.reason,
      });

      return;
    }

    applyCoupon(result.coupon);

    setMessage({
      type: "success",
      text: `${result.coupon.code} applied successfully!`,
    });

    setTimeout(() => {
      navigate("/bag");
    }, 700);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleApplyCoupon(couponCode);
  };

  return (
    <main className="max-w-[1440px] mx-auto px-5 md:px-10 py-12">

      {/* Heading */}
      <Link
        to="/bag"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#E45B35] mb-8"
      >
        <ArrowLeft size={16} />
        Back to shopping bag
      </Link>

      <section className="mb-10">
        <p className="text-xs tracking-widest text-[#E45B35] font-semibold mb-3">
          A LITTLE SOMETHING EXTRA
        </p>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight">
          UNLOCK YOUR
          <br />
          <span className="text-[#E45B35]">NEXT DEAL.</span>
        </h1>

        <p className="text-gray-500 mt-4 max-w-lg">
          Find an offer that fits your order and save
          on your next favourite pair.
        </p>
      </section>

      {/* Manual coupon entry */}
      <section className="max-w-2xl bg-[#E7E3D9] p-6 md:p-8 mb-12">

        <div className="flex items-center gap-3 mb-5">
          <Tag size={22} />

          <div>
            <h2 className="font-bold text-lg">
              Have a coupon code?
            </h2>

            <p className="text-sm text-gray-500">
              Enter your code below.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={couponCode}
            onChange={(e) => {
              setCouponCode(e.target.value);
              setMessage(null);
            }}
            placeholder="Enter coupon code"
            aria-label="Coupon code"
            className="flex-1 min-w-0 bg-white border border-black/15 px-4 py-3 text-sm uppercase focus:outline-none focus:border-[#E45B35]"
          />

          <button
            type="submit"
            className="bg-[#1C1C1C] text-white px-8 py-3 text-sm font-bold hover:bg-[#E45B35] transition-colors"
          >
            APPLY CODE
          </button>
        </form>

        {message && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 text-sm font-medium ${
              message.type === "success"
                ? "text-green-700"
                : "text-red-600"
            }`}
          >
            {message.text}
          </p>
        )}

      </section>

      {/* Available coupons */}
      <section className="mb-14">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black">
              AVAILABLE OFFERS
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Offers you can use on this order.
            </p>
          </div>

          <span className="text-sm text-green-700 font-semibold">
            {availableCoupons.length} available
          </span>
        </div>

        {availableCoupons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {availableCoupons.map(({ coupon }) => (
              <CouponCard
                key={coupon.id}
                coupon={coupon}
                available={true}
                isApplied={appliedCoupon?.code === coupon.code}
                onApply={handleApplyCoupon}
              />
            ))}
          </div>
        ) : (
          <div className="border border-black/10 p-8 text-center">
            <p className="font-semibold">
              No offers available yet.
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Add more products to unlock available coupons.
            </p>
          </div>
        )}

      </section>

      {/* Unavailable coupons */}
      <section className="mb-14">

        <div className="mb-6">
          <h2 className="text-2xl font-black">
            UNAVAILABLE OFFERS
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Add more to your order to unlock these deals.
          </p>
        </div>

        {unavailableCoupons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {unavailableCoupons.map(
              ({ coupon, reason }) => (
                <CouponCard
                  key={coupon.id}
                  coupon={coupon}
                  available={false}
                  reason={reason}
                  isApplied={false}
                  onApply={handleApplyCoupon}
                />
              )
            )}
          </div>
        ) : (
          <p className="text-sm text-green-700">
            Great! All available offers are unlocked.
          </p>
        )}

      </section>

      <Link
        to="/bag"
        className="inline-flex items-center gap-2 bg-[#1C1C1C] text-white px-8 py-4 text-sm font-bold hover:bg-[#E45B35]"
      >
        RETURN TO BAG
      </Link>

    </main>
  );
}

export default Coupons;
