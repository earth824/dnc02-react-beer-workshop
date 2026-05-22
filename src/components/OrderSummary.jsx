// ============================================================
// LAB 5 — Derived State & Conditional Rendering
// ============================================================
// Replace all hardcoded amounts with values from props,
// and conditionally show the discount row.
//
// TODO 1: Accept props:
//   subtotal  (number)
//   discount  (number)
//   shipping  (number)
//   total     (number)
//
// TODO 2: Replace all hardcoded amounts with formatted prop values.
//         Price formatting helper:
//         (amount).toLocaleString('th-TH', { minimumFractionDigits: 2 })
//
// TODO 3: Only render the discount row when discount > 0.
//         Hint: use {discount > 0 && <div>...</div>}
// ============================================================

export default function OrderSummary() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
      <h3 className="font-medium">Order Summary</h3>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>฿4,991.00</span>
        </div>
        <div className="flex justify-between text-green-500">
          <span>Discount(First20)</span>
          <span>-฿998.20</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>฿100.00</span>
        </div>
        <div className="h-px bg-gray-200"></div>
        <div className="flex justify-between">
          <span className="font-medium">Total</span>
          <span className="font-medium">฿4,092.80</span>
        </div>
        <button className="text-white bg-black h-9 rounded-md text-sm hover:opacity-80">
          Checkout
        </button>
      </div>
    </div>
  );
}
