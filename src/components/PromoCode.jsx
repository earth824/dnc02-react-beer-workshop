// ============================================================
// LAB 5 — Derived State & Conditional Rendering
// ============================================================
// Make the promo code input controlled and wire up the Apply button.
//
// TODO 1: Accept props:
//   value     — current input value (string)
//   onChange  — called with new string when the user types
//   onApply   — called when Apply is clicked
//
// TODO 2: Wire the input:
//   value={value}
//   onChange={(e) => onChange(e.target.value)}
//
// TODO 3: Wire the Apply button:
//   onClick={onApply}
//
// TODO 4: Enable the Apply button only when value.trim().length > 0
//         (remove the hardcoded disabled attribute)
// ============================================================

export default function PromoCode() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
      <h3 className="font-medium">Promo Code</h3>
      <div className="flex gap-2">
        <input
          type="text"
          className="outline-none py-1.5 px-3 border border-gray-200 w-full rounded-md h-9"
          placeholder="Enter promo code"
        />
        <button
          className="px-4 py-2 rounded-md text-sm border border-gray-200 disabled:text-gray-400 disabled:bg-transparent h-9 hover:bg-gray-100"
          disabled
        >
          Apply
        </button>
      </div>
    </div>
  );
}
