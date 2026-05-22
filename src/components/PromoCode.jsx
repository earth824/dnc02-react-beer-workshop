// ============================================================
// LAB 5 — Derived State & Conditional Rendering
// ============================================================
// TODO 1: Accept { value, onChange, onApply } as props
// TODO 2: Wire the input value and onChange handler
// TODO 3: Wire the Apply button onClick to onApply
// TODO 4: Enable Apply only when value.trim().length > 0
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
