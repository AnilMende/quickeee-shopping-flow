

import { Tag, CheckCircle2 } from "lucide-react";
import { formatPrice } from "../utils/priceCalculator.js";

function CouponCard({
  coupon,
  available,
  reason,
  isApplied,
  onApply,
}) {
  return (
    <article
      className={`border p-5 md:p-6 bg-white transition-colors ${
        isApplied
          ? "border-green-600"
          : "border-black/10"
      }`}
    >
      <div className="flex items-start justify-between gap-3">

        <div className="flex gap-3">
          <div className="w-11 h-11 shrink-0 bg-[#F7F5F0] flex items-center justify-center">
            <Tag size={20} />
          </div>

          <div>
            <p className="font-black text-lg">
              {coupon.code}
            </p>

            <h3 className="font-semibold mt-1">
              {coupon.title}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {coupon.description}
            </p>
          </div>
        </div>

        {isApplied && (
          <CheckCircle2
            size={22}
            className="text-green-600 shrink-0"
          />
        )}
      </div>

      <div className="border-t border-dashed border-black/15 mt-5 pt-4">

        <p className="text-xs text-gray-500">
          Minimum order: {formatPrice(coupon.minOrder)}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          {coupon.type === "percentage"
            ? `Maximum discount: ${formatPrice(coupon.maxDiscount)}`
            : "Flat discount"}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          Valid until:{" "}
          {new Date(
            `${coupon.expiry}T00:00:00`
          ).toLocaleDateString("en-IN")}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">

          <span
            className={`text-xs font-semibold ${
              available ? "text-green-700" : "text-red-600"
            }`}
          >
            {available ? "AVAILABLE" : reason}
          </span>

          <button
            onClick={() => onApply(coupon.code)}
            disabled={!available || isApplied}
            className="px-5 py-2.5 text-xs font-bold bg-[#1C1C1C] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#E45B35] transition-colors"
          >
            {isApplied ? "APPLIED" : "APPLY"}
          </button>

        </div>
      </div>
    </article>
  );
}

export default CouponCard;
