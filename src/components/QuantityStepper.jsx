
import { Minus, Plus } from "lucide-react";

function QuantityStepper({ quantity, onDecrease, onIncrease }) {
  return (
    <div className="inline-flex items-center border border-black/15">
      <button
        onClick={onDecrease}
        aria-label="Decrease quantity"
        className="w-9 h-9 flex items-center justify-center hover:bg-gray-100"
      >
        <Minus size={14} />
      </button>

      <span
        className="w-9 text-center text-sm font-semibold"
        aria-live="polite"
      >
        {quantity}
      </span>

      <button
        onClick={onIncrease}
        aria-label="Increase quantity"
        className="w-9 h-9 flex items-center justify-center hover:bg-gray-100"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

export default QuantityStepper;
