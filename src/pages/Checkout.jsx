
import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    ArrowLeft,
    MapPin,
    CreditCard,
    Smartphone,
    Building2,
    Banknote,
    ShieldCheck,
    CheckCircle2,
} from "lucide-react";

import { useCart } from "../context/CartContext.jsx";
import savedAddress from "../data/address.js";
import { banks, upiApps } from "../data/paymentMethods.js";

import {
    calculateCartTotals,
    formatPrice,
} from "../utils/priceCalculator.js";

import {
    detectCardType,
    validateUPI,
    validateCardNumber,
    validateExpiry,
    validateCVV,
    validateAddress,
} from "../utils/paymentValidator.js";

const initialCard = {
    number: "",
    expiry: "",
    cvv: "",
    name: "",
};

const initialAddress = {
    ...savedAddress,
};

function Checkout() {
    const navigate = useNavigate();

    const { items, appliedCoupon } = useCart();

    const totals = useMemo(
        () => calculateCartTotals(items, appliedCoupon),
        [items, appliedCoupon]
    );

    const [address, setAddress] = useState(initialAddress);
    const [editingAddress, setEditingAddress] = useState(false);

    const [paymentMethod, setPaymentMethod] = useState("upi");
    const [upiType, setUpiType] = useState("app");
    const [selectedUpiApp, setSelectedUpiApp] = useState("Google Pay");
    const [upiId, setUpiId] = useState("");

    const [card, setCard] = useState(initialCard);
    const [selectedBank, setSelectedBank] = useState("HDFC Bank");

    const [processing, setProcessing] = useState(false);
    const [addressError, setAddressError] = useState("");

    const codEligible = totals.payableAmount < 5000;

    const cardType = detectCardType(card.number);

    const validAddress = validateAddress(address);

    const cardValid =
        validateCardNumber(card.number) &&
        validateExpiry(card.expiry) &&
        validateCVV(card.cvv) &&
        card.name.trim().length >= 3;

    const paymentValid = (() => {
        switch (paymentMethod) {
            case "upi":
                return upiType === "app"
                    ? Boolean(selectedUpiApp)
                    : validateUPI(upiId);

            case "card":
                return cardValid;

            case "netbanking":
                return Boolean(selectedBank);

            case "cod":
                return codEligible;

            default:
                return false;
        }
    })();

    const checkoutValid =
        items.length > 0 &&
        validAddress &&
        paymentValid &&
        !processing;

    const updateAddress = (field, value) => {
        setAddress((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleAddressSave = () => {
        if (!validateAddress(address)) {
            setAddressError(
                "Please enter valid details in all required fields."
            );
            return;
        }

        setAddressError("");
        setEditingAddress(false);
    };

    const handleCardNumber = (value) => {
        const digits = value.replace(/\D/g, "").slice(0, 19);

        const formatted = digits.match(/.{1,4}/g)?.join(" ") || "";

        setCard((previous) => ({
            ...previous,
            number: formatted,
        }));
    };

    const handleExpiry = (value) => {
        const digits = value.replace(/\D/g, "").slice(0, 4);

        const formatted =
            digits.length > 2
                ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                : digits;

        setCard((previous) => ({
            ...previous,
            expiry: formatted,
        }));
    };

    const paymentMethodLabel =
        paymentMethod === "upi"
            ? upiType === "app"
                ? `UPI - ${selectedUpiApp}`
                : "UPI"
            : paymentMethod === "card"
                ? `Card - ${cardType}`
                : paymentMethod === "netbanking"
                    ? `Net Banking - ${selectedBank}`
                    : "Cash on Delivery";

    const handlePayment = () => {
        if (!checkoutValid) return;

        setProcessing(true);

        // Mock payment processing.
        // No real gateway and no card details are transmitted.
        const order = {
            id: `SF${Date.now().toString().slice(-8)}`,
            amount: totals.payableAmount,
            paymentMethod: paymentMethodLabel,
            address: { ...address },
            items: items.map((item) => ({
                id: item.id,
                brand: item.brand,
                name: item.name,
                price: item.price,
                size: item.size,
                quantity: item.quantity,
                image: item.image,
            })),
            date: new Date().toISOString(),
            estimatedDelivery: new Date(
                Date.now() + 5 * 24 * 60 * 60 * 1000
            ).toISOString(),
        };

        // Allow the mock processing state to be visible.
        setTimeout(() => {
            setCard(initialCard);
            setUpiId("");

            navigate("/success", {
                state: { order },
            });
        }, 1800);
    };

    if (items.length === 0) {
        return (
            <main className="min-h-[65vh] flex flex-col items-center justify-center px-5 text-center">
                <h1 className="text-3xl font-black">
                    YOUR BAG IS EMPTY.
                </h1>

                <Link
                    to="/"
                    className="mt-6 bg-[#1C1C1C] text-white px-7 py-3"
                >
                    CONTINUE SHOPPING
                </Link>
            </main>
        );
    }

    return (
        <main className="max-w-[1440px] mx-auto px-5 md:px-10 py-10">

            <Link
                to="/bag"
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#E45B35] mb-8"
            >
                <ArrowLeft size={16} />
                Back to bag
            </Link>

            <div className="mb-10">
                <p className="text-xs tracking-widest text-[#E45B35] font-semibold mb-3">
                    ALMOST YOURS
                </p>

                <h1 className="text-4xl md:text-6xl font-black tracking-tight">
                    CHECKOUT.
                </h1>

                <p className="text-sm text-gray-500 mt-3">
                    Complete your details and choose how you'd like to pay.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 lg:gap-14">

                {/* LEFT: ADDRESS AND PAYMENT */}
                <div className="space-y-10">

                    {/* ADDRESS */}
                    <section>
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-3">
                                <MapPin size={22} />

                                <h2 className="text-xl font-black">
                                    DELIVERY ADDRESS
                                </h2>
                            </div>

                            {!editingAddress && (
                                <button
                                    onClick={() => setEditingAddress(true)}
                                    className="text-sm font-semibold text-[#E45B35]"
                                >
                                    CHANGE / EDIT
                                </button>
                            )}
                        </div>

                        {!editingAddress ? (
                            <div className="border border-black/10 p-5 md:p-6">

                                <div className="flex justify-between gap-3">
                                    <div>
                                        <p className="font-bold">
                                            {address.fullName}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                                            {address.addressLine},
                                            {" "}{address.locality},
                                            {" "}{address.city},
                                            {" "}{address.state} - {address.pincode}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-2">
                                            Phone: {address.phone}
                                        </p>
                                    </div>

                                    <span className="text-xs bg-[#E7E3D9] px-3 py-1 h-fit font-semibold">
                                        {address.type}
                                    </span>
                                </div>

                            </div>
                        ) : (
                            <div className="border border-black/10 p-5 md:p-6">

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                    {[
                                        ["fullName", "Full name"],
                                        ["phone", "Phone number"],
                                        ["addressLine", "Flat / House / Street"],
                                        ["locality", "Locality"],
                                        ["city", "City"],
                                        ["state", "State"],
                                        ["pincode", "PIN code"],
                                    ].map(([field, label]) => (
                                        <div
                                            key={field}
                                            className={
                                                field === "addressLine"
                                                    ? "sm:col-span-2"
                                                    : ""
                                            }
                                        >
                                            <label
                                                htmlFor={`address-${field}`}
                                                className="block text-xs font-semibold mb-2"
                                            >
                                                {label}
                                            </label>

                                            <input
                                                id={`address-${field}`}
                                                value={address[field]}
                                                onChange={(e) =>
                                                    updateAddress(field, e.target.value)
                                                }
                                                className="w-full border border-black/15 p-3 text-sm focus:outline-none focus:border-[#E45B35]"
                                            />
                                        </div>
                                    ))}

                                </div>

                                {addressError && (
                                    <p className="text-sm text-red-600 mt-4">
                                        {addressError}
                                    </p>
                                )}

                                <div className="flex gap-3 mt-5">
                                    <button
                                        onClick={handleAddressSave}
                                        className="bg-[#1C1C1C] text-white px-6 py-3 text-sm font-semibold"
                                    >
                                        SAVE ADDRESS
                                    </button>

                                    <button
                                        onClick={() => {
                                            setAddress(initialAddress);
                                            setAddressError("");
                                            setEditingAddress(false);
                                        }}
                                        className="border border-black/15 px-6 py-3 text-sm"
                                    >
                                        CANCEL
                                    </button>
                                </div>

                            </div>
                        )}

                        {!validAddress && !editingAddress && (
                            <p className="text-sm text-red-600 mt-3">
                                Please correct the saved address before continuing.
                            </p>
                        )}

                    </section>

                    {/* PAYMENT */}
                    <section>
                        <div className="flex items-center gap-3 mb-6">
                            <CreditCard size={22} />

                            <h2 className="text-xl font-black">
                                PAYMENT METHOD
                            </h2>
                        </div>

                        <div className="space-y-3">

                            {/* UPI */}
                            <div className="border border-black/10">
                                <button
                                    onClick={() => setPaymentMethod("upi")}
                                    className={`w-full flex items-center gap-3 p-4 text-left ${paymentMethod === "upi" ? "bg-[#F7F5F0]" : ""
                                        }`}
                                >
                                    <Smartphone size={21} />

                                    <span className="flex-1 font-semibold text-sm">
                                        UPI
                                    </span>

                                    <span className={`w-4 h-4 rounded-full border ${paymentMethod === "upi"
                                        ? "border-[#E45B35] bg-[#E45B35]"
                                        : "border-gray-400"
                                        }`} />
                                </button>

                                {paymentMethod === "upi" && (
                                    <div className="px-5 pb-5 space-y-4">

                                        <div className="flex gap-3 flex-wrap">
                                            <button
                                                onClick={() => setUpiType("app")}
                                                className={`px-4 py-2 text-xs border ${upiType === "app"
                                                    ? "border-[#E45B35] bg-white"
                                                    : "border-black/15"
                                                    }`}
                                            >
                                                PAY BY APP
                                            </button>

                                            <button
                                                onClick={() => setUpiType("id")}
                                                className={`px-4 py-2 text-xs border ${upiType === "id"
                                                    ? "border-[#E45B35] bg-white"
                                                    : "border-black/15"
                                                    }`}
                                            >
                                                ENTER UPI ID
                                            </button>
                                        </div>

                                        {upiType === "app" ? (
                                            <div className="grid grid-cols-3 gap-3">
                                                {upiApps.map((app) => (
                                                    <button
                                                        key={app}
                                                        onClick={() => setSelectedUpiApp(app)}
                                                        className={`p-3 text-xs border font-semibold ${selectedUpiApp === app
                                                            ? "border-[#E45B35] bg-white"
                                                            : "border-black/10"
                                                            }`}
                                                    >
                                                        {app}
                                                    </button>
                                                ))}
                                            </div>
                                        ) : (
                                            <div>
                                                <label
                                                    htmlFor="upi-id"
                                                    className="block text-xs font-semibold mb-2"
                                                >
                                                    YOUR UPI ID
                                                </label>

                                                <input
                                                    id="upi-id"
                                                    value={upiId}
                                                    onChange={(e) => setUpiId(e.target.value)}
                                                    placeholder="example@okaxis"
                                                    className="w-full border border-black/15 p-3 text-sm focus:outline-none focus:border-[#E45B35]"
                                                />

                                                {upiId && !validateUPI(upiId) && (
                                                    <p className="text-xs text-red-600 mt-2">
                                                        Enter a valid UPI ID.
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                    </div>
                                )}
                            </div>

                            {/* CARD */}
                            <div className="border border-black/10">
                                <button
                                    onClick={() => setPaymentMethod("card")}
                                    className={`w-full flex items-center gap-3 p-4 text-left ${paymentMethod === "card" ? "bg-[#F7F5F0]" : ""
                                        }`}
                                >
                                    <CreditCard size={21} />

                                    <span className="flex-1 font-semibold text-sm">
                                        Credit / Debit Card
                                    </span>

                                    <span className={`w-4 h-4 rounded-full border ${paymentMethod === "card"
                                        ? "border-[#E45B35] bg-[#E45B35]"
                                        : "border-gray-400"
                                        }`} />
                                </button>

                                {paymentMethod === "card" && (
                                    <div className="px-5 pb-5 space-y-4">

                                        <div>
                                            <label htmlFor="card-number" className="block text-xs font-semibold mb-2">
                                                CARD NUMBER
                                            </label>

                                            <input
                                                id="card-number"
                                                inputMode="numeric"
                                                autoComplete="off"
                                                value={card.number}
                                                onChange={(e) => handleCardNumber(e.target.value)}
                                                placeholder="1234 5678 9012 3456"
                                                className="w-full border border-black/15 p-3 text-sm tracking-widest focus:outline-none focus:border-[#E45B35]"
                                            />

                                            {card.number && (
                                                <p className="text-xs mt-2 text-gray-500">
                                                    {cardType !== "Unknown"
                                                        ? `${cardType} detected`
                                                        : "Card network not recognised"}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="card-name" className="block text-xs font-semibold mb-2">
                                                CARDHOLDER NAME
                                            </label>

                                            <input
                                                id="card-name"
                                                autoComplete="off"
                                                value={card.name}
                                                onChange={(e) =>
                                                    setCard({ ...card, name: e.target.value })
                                                }
                                                placeholder="Name on card"
                                                className="w-full border border-black/15 p-3 text-sm focus:outline-none focus:border-[#E45B35]"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">

                                            <div>
                                                <label htmlFor="card-expiry" className="block text-xs font-semibold mb-2">
                                                    EXPIRY (MM/YY)
                                                </label>

                                                <input
                                                    id="card-expiry"
                                                    autoComplete="off"
                                                    value={card.expiry}
                                                    onChange={(e) => handleExpiry(e.target.value)}
                                                    placeholder="MM/YY"
                                                    maxLength={5}
                                                    className="w-full border border-black/15 p-3 text-sm focus:outline-none focus:border-[#E45B35]"
                                                />
                                            </div>

                                            <div>
                                                <label htmlFor="card-cvv" className="block text-xs font-semibold mb-2">
                                                    CVV
                                                </label>

                                                <input
                                                    id="card-cvv"
                                                    inputMode="numeric"
                                                    autoComplete="off"
                                                    type="password"
                                                    maxLength={4}
                                                    value={card.cvv}
                                                    onChange={(e) =>
                                                        setCard({
                                                            ...card,
                                                            cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                                                        })
                                                    }
                                                    placeholder="•••"
                                                    className="w-full border border-black/15 p-3 text-sm focus:outline-none focus:border-[#E45B35]"
                                                />
                                            </div>

                                        </div>

                                        <p className="text-xs text-gray-500">
                                            Mock payment only. Never enter real card details.
                                        </p>

                                    </div>
                                )}
                            </div>

                            {/* NET BANKING */}
                            <div className="border border-black/10">
                                <button
                                    onClick={() => setPaymentMethod("netbanking")}
                                    className={`w-full flex items-center gap-3 p-4 text-left ${paymentMethod === "netbanking" ? "bg-[#F7F5F0]" : ""
                                        }`}
                                >
                                    <Building2 size={21} />

                                    <span className="flex-1 font-semibold text-sm">
                                        Net Banking
                                    </span>

                                    <span className={`w-4 h-4 rounded-full border ${paymentMethod === "netbanking"
                                        ? "border-[#E45B35] bg-[#E45B35]"
                                        : "border-gray-400"
                                        }`} />
                                </button>

                                {paymentMethod === "netbanking" && (
                                    <div className="px-5 pb-5">

                                        <p className="text-xs font-semibold mb-3">
                                            SELECT YOUR BANK
                                        </p>

                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                                            {banks.slice(0, 4).map((bank) => (
                                                <button
                                                    key={bank}
                                                    onClick={() => setSelectedBank(bank)}
                                                    className={`p-3 border text-xs font-medium ${selectedBank === bank
                                                        ? "border-[#E45B35] bg-[#F7F5F0]"
                                                        : "border-black/10"
                                                        }`}
                                                >
                                                    {bank}
                                                </button>
                                            ))}
                                        </div>

                                        <label htmlFor="bank-select" className="block text-xs font-semibold mb-2">
                                            MORE BANKS
                                        </label>

                                        <select
                                            id="bank-select"
                                            value={selectedBank}
                                            onChange={(e) => setSelectedBank(e.target.value)}
                                            className="w-full border border-black/15 p-3 text-sm bg-white"
                                        >
                                            {banks.map((bank) => (
                                                <option key={bank} value={bank}>
                                                    {bank}
                                                </option>
                                            ))}
                                        </select>

                                    </div>
                                )}
                            </div>

                            {/* COD */}
                            <div className="border border-black/10">
                                <button
                                    onClick={() => {
                                        if (codEligible) {
                                            setPaymentMethod("cod");
                                        }
                                    }}
                                    disabled={!codEligible}
                                    className={`w-full flex items-center gap-3 p-4 text-left disabled:opacity-50 disabled:cursor-not-allowed ${paymentMethod === "cod" ? "bg-[#F7F5F0]" : ""
                                        }`}
                                >
                                    <Banknote size={21} />

                                    <span className="flex-1">
                                        <span className="block font-semibold text-sm">
                                            Cash on Delivery
                                        </span>

                                        <span className="block text-xs text-gray-500 mt-1">
                                            {codEligible
                                                ? "Pay when your order arrives."
                                                : "Available only for orders below ₹5,000."}
                                        </span>
                                    </span>

                                    <span className={`w-4 h-4 rounded-full border ${paymentMethod === "cod"
                                        ? "border-[#E45B35] bg-[#E45B35]"
                                        : "border-gray-400"
                                        }`} />
                                </button>
                            </div>

                        </div>
                    </section>
                </div>

                {/* RIGHT: ORDER SUMMARY */}
                <aside className="h-fit lg:sticky lg:top-28 border border-black/10 p-5 md:p-7">

                    <h2 className="text-xl font-black mb-6">
                        ORDER SUMMARY
                    </h2>

                    <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                        {items.map((item) => (
                            <div
                                key={`${item.id}-${item.size}`}
                                className="flex gap-3"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-16 h-16 object-cover bg-[#EFEEE9]"
                                />

                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-sm">
                                        {item.name}
                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">
                                        UK {item.size} · Qty {item.quantity}
                                    </p>

                                    <p className="text-sm font-bold mt-1">
                                        {formatPrice(item.price * item.quantity)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-black/10 mt-6 pt-5 space-y-3 text-sm">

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
                            <span className="text-gray-500">Delivery</span>
                            <span>
                                {totals.deliveryFee === 0
                                    ? "FREE"
                                    : formatPrice(totals.deliveryFee)}
                            </span>
                        </div>

                        <div className="border-t border-black/10 pt-4 flex justify-between font-black text-lg">
                            <span>Payable</span>
                            <span>{formatPrice(totals.payableAmount)}</span>
                        </div>

                    </div>

                    <button
                        onClick={handlePayment}
                        disabled={!checkoutValid}
                        className="w-full mt-7 bg-[#1C1C1C] text-white py-4 text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#E45B35] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        {processing ? (
                            <>
                                <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                                PROCESSING...
                            </>
                        ) : (
                            `PAY ${formatPrice(totals.payableAmount)}`
                        )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-4">
                        <ShieldCheck size={15} />
                        Secure mock checkout
                    </div>

                    {!validAddress && (
                        <p className="text-xs text-red-600 mt-3 text-center">
                            Please provide a valid delivery address.
                        </p>
                    )}

                    {paymentMethod === "cod" && !codEligible && (
                        <p className="text-xs text-red-600 mt-3 text-center">
                            COD is unavailable for orders of ₹5,000 or more.
                        </p>
                    )}

                </aside>
            </div>
        </main>
    );
}

export default Checkout;
