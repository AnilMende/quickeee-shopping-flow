
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  CheckCircle2,
  Package,
  ArrowRight,
  CalendarDays,
  CreditCard,
  ShoppingBag,
} from "lucide-react";

const Success = () => {
    
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const order = location.state?.order;

  // Prevent direct access without a completed mock order.
  if (!order) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <Package size={48} className="mb-4 text-gray-400" />
        <h1 className="text-2xl font-bold">No order found</h1>
        <p className="mt-2 text-gray-500">
          Complete checkout to view your order confirmation.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-xl bg-black px-6 py-3 text-white"
        >
          Continue shopping
        </Link>
      </main>
    );
  }

  const orderDate = new Date(order.date);

  const formattedDate = orderDate.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const handleContinueShopping = () => {
    clearCart();
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">

        {/* Success header */}
        <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <div className="success-icon mx-auto mb-5">
            <CheckCircle2 size={54} strokeWidth={1.8} />
          </div>

          <p className="font-semibold text-green-600">
            PAYMENT SUCCESSFUL
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Order placed successfully!
          </h1>

          <p className="mt-3 text-gray-500">
            Thank you for shopping with us. Your order is confirmed.
          </p>

          <div className="mt-6 rounded-xl bg-gray-50 p-5">
            <p className="text-sm text-gray-500">Amount paid</p>
            <p className="mt-1 text-3xl font-bold">
              ₹{Number(order.amount).toLocaleString("en-IN")}
            </p>
          </div>
        </section>

        {/* Order details */}
        <section className="mt-5 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">Order details</h2>

          <div className="mt-5 space-y-4">
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Order ID</span>
              <span className="font-semibold text-right">
                {order.id}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Payment method</span>
              <span className="font-semibold text-right">
                {order.paymentMethod}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Date & time</span>
              <span className="font-semibold text-right">
                {formattedDate}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Estimated delivery</span>
              <span className="font-semibold text-right">
                {new Date(order.estimatedDelivery).toLocaleDateString(
                  "en-IN",
                  { dateStyle: "medium" }
                )}
              </span>
            </div>
          </div>
        </section>

        {/* Items summary */}
        <section className="mt-5 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">
            Items ordered ({order.items?.length || 0})
          </h2>

          <div className="mt-4 space-y-4">
            {order.items?.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-lg bg-gray-100 object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Size: {item.size} · Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  ₹{(
                    Number(item.price) * Number(item.quantity)
                  ).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Continue shopping */}
        <button
          onClick={handleContinueShopping}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800"
        >
          <ShoppingBag size={19} />
          Continue shopping
          <ArrowRight size={19} />
        </button>

      </div>
    </main>
  );
}

export default Success;
