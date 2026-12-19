
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Trash2, Tag } from "lucide-react";

import { useCart } from "../context/CartContext.jsx";
import QuantityStepper from "../components/QuantityStepper.jsx";
import {
    calculateCartTotals,
    formatPrice,
} from "../utils/priceCalculator.js";

function Bag() {
    const {
        items,
        appliedCoupon,
        removeFromCart,
        updateQuantity,
        updateVariant,
        removeCoupon,
    } = useCart();

    const totals = calculateCartTotals(items, appliedCoupon);

    const couponStillEligible =
        appliedCoupon &&
        totals.subtotal >= appliedCoupon.minOrder;

    if (items.length === 0) {
        return (
            <main className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 text-center min-h-[65vh] flex flex-col items-center justify-center">

                <div className="w-20 h-20 rounded-full bg-[#E7E3D9] flex items-center justify-center">
                    <ShoppingBag size={32} />
                </div>

                <h1 className="text-3xl md:text-4xl font-black mt-7">
                    YOUR BAG IS EMPTY.
                </h1>

                <p className="text-gray-500 mt-3">
                    Looks like you haven't found your next favourite yet.
                </p>

                <Link
                    to="/"
                    className="mt-8 bg-[#1C1C1C] text-white px-8 py-4 text-sm font-semibold hover:bg-[#E45B35] transition-colors"
                >
                    EXPLORE COLLECTION
                </Link>

            </main>
        );
    }

    return (
        <main className="max-w-[1440px] mx-auto px-5 md:px-10 py-12">

            {/* Heading */}
            <div className="mb-10">
                <p className="text-xs tracking-widest text-[#E45B35] font-semibold mb-3">
                    YOUR SELECTION
                </p>

                <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                    YOUR BAG.
                </h1>

                <p className="text-gray-500 mt-3 text-sm">
                    {items.reduce((sum, item) => sum + item.quantity, 0)} items in your bag
                </p>
            </div>

            {/* Free delivery message */}
            {totals.subtotal > 0 && (
                <div className="bg-[#E7E3D9] p-4 mb-8">
                    {totals.deliveryFee === 0 ? (
                        <p className="text-sm font-semibold">
                            You've unlocked FREE delivery!
                        </p>
                    ) : (
                        <p className="text-sm">
                            Add{" "}
                            <strong>
                                {formatPrice(totals.amountForFreeDelivery)}
                            </strong>{" "}
                            more to unlock free delivery.
                        </p>
                    )}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">

                {/* Cart items */}
                <section>
                    <div className="flex justify-between border-b border-black/15 pb-4 mb-6">
                        <h2 className="font-bold text-lg">
                            Shopping items
                        </h2>

                        <span className="text-sm text-gray-500">
                            {items.length} products
                        </span>
                    </div>

                    <div className="space-y-7">
                        {items.map((item) => (
                            <article
                                key={`${item.id}-${item.size}`}
                                className="flex gap-4 md:gap-6 pb-7 border-b border-black/10"
                            >
                                <div className="w-28 h-32 md:w-40 md:h-44 bg-[#EFEEE9] shrink-0">
                                    <img
                                        src={item.image}
                                        alt={`${item.brand} ${item.name}`}
                                        className="w-full h-full object-cover mix-blend-multiply"
                                    />
                                </div>

                                <div className="flex-1 min-w-0">

                                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                                        {item.brand}
                                    </p>

                                    <h3 className="font-bold mt-1">
                                        {item.name}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {item.color}
                                    </p>

                                    <div className="mt-3 flex flex-wrap items-center gap-3">

                                        <label
                                            htmlFor={`bag-size-${item.id}-${item.size}`}
                                            className="text-xs text-gray-500"
                                        >
                                            Size
                                        </label>

                                        <select
                                            id={`bag-size-${item.id}-${item.size}`}
                                            value={item.size}
                                            onChange={(e) =>
                                                updateVariant(
                                                    item.id,
                                                    item.size,
                                                    Number(e.target.value)
                                                )
                                            }
                                            className="border border-black/15 bg-white px-2 py-1 text-sm"
                                        >
                                            {item.sizes.map((size) => (
                                                <option key={size} value={size}>
                                                    UK {size}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                                        <QuantityStepper
                                            quantity={item.quantity}
                                            onDecrease={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.size,
                                                    item.quantity - 1
                                                )
                                            }
                                            onIncrease={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.size,
                                                    item.quantity + 1
                                                )
                                            }
                                        />

                                        <div className="text-right">
                                            <p className="font-bold">
                                                {formatPrice(item.price * item.quantity)}
                                            </p>

                                            <p className="text-xs text-gray-400 line-through">
                                                {formatPrice(item.mrp * item.quantity)}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() =>
                                            removeFromCart(item.id, item.size)
                                        }
                                        className="mt-4 flex items-center gap-2 text-xs text-red-600 hover:underline"
                                    >
                                        <Trash2 size={14} />
                                        Remove
                                    </button>

                                </div>
                            </article>
                        ))}
                    </div>

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold mt-8 hover:text-[#E45B35]"
                    >
                        Continue shopping <ArrowRight size={16} />
                    </Link>
                </section>

                {/* Order summary */}
                <aside className="h-fit border border-black/10 p-6 md:p-7 lg:sticky lg:top-28">

                    <h2 className="text-xl font-black mb-7">
                        ORDER SUMMARY
                    </h2>

                    <div className="space-y-4 text-sm">

                        <div className="flex justify-between">
                            <span className="text-gray-500">Total MRP</span>
                            <span>{formatPrice(totals.totalMRP)}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Product discount</span>
                            <span className="text-green-700">
                                -{formatPrice(totals.productDiscount)}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Coupon discount</span>
                            <span className="text-green-700">
                                -{formatPrice(totals.couponDiscount)}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Delivery fee</span>
                            <span>
                                {totals.deliveryFee === 0
                                    ? "FREE"
                                    : formatPrice(totals.deliveryFee)}
                            </span>
                        </div>

                        <div className="border-t border-black/15 pt-5 flex justify-between font-bold text-base">
                            <span>Amount payable</span>
                            <span>{formatPrice(totals.payableAmount)}</span>
                        </div>

                    </div>

                    {/* Coupon section */}
                    <div className="border border-black/10 p-4 mt-7">

                        <div className="flex items-center gap-2 mb-3">
                            <Tag size={17} />
                            <span className="text-sm font-semibold">
                                Apply a coupon
                            </span>
                        </div>

                        {appliedCoupon && couponStillEligible ? (
                            <div>
                                <p className="text-sm font-semibold text-red-600">
                                    {appliedCoupon.code} is no longer eligible.
                                </p>

                                <p className="text-xs text-gray-500 mt-1">
                                    Your order no longer meets the minimum purchase requirement.
                                </p>

                                <button
                                    onClick={removeCoupon}
                                    className="text-xs text-red-600 underline mt-2"
                                >
                                    Remove coupon
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/coupons"
                                className="text-sm text-[#E45B35] font-semibold"
                            >
                                View available offers →
                            </Link>
                        )}
                    </div>

                    <Link
                        to="/checkout"
                        className="mt-7 w-full flex justify-center items-center gap-2 bg-[#1C1C1C] text-white py-4 text-sm font-bold hover:bg-[#E45B35] transition-colors"
                    >
                        PROCEED TO CHECKOUT
                        <ArrowRight size={17} />
                    </Link>

                    <p className="text-xs text-gray-400 text-center mt-4">
                        Secure checkout · Payments are simulated
                    </p>

                </aside>
            </div>
        </main>
    );
}

export default Bag;
