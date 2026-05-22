// ============================================================
// LAB 1 — JSX & Components
// ============================================================
// Move one cart item block from App.jsx into this component.
// No props yet — hardcoded content is fine for now.
// ============================================================

// ============================================================
// LAB 2 — Props
// ============================================================
// This component currently renders hardcoded Kirin data.
// Make it reusable by accepting props.
//
// TODO 1: Update the function signature to accept props:
//   export default function CartItem({ product, quantity })
//
// TODO 2: Replace every hardcoded value with the correct prop:
//   - image src       → {product.image}
//   - image alt       → {product.name}
//   - product name    → {product.name}
//   - description     → {product.description}
//   - unit price      → formatted from product.price
//   - line total      → formatted from product.price * quantity
//
// Price formatting helper:
//   (price).toLocaleString('th-TH', { minimumFractionDigits: 2 })
//
// ============================================================
// LAB 4 — State & Events
// ============================================================
// TODO 3: Accept two more props:
//   onIncrease  (called when + is clicked)
//   onDecrease  (called when - is clicked)
//
// TODO 4: Wire onClick={onIncrease} to the + button
// TODO 5: Wire onClick={onDecrease} to the - button
// ============================================================

import kirin from '../assets/kirin.jpg';

export default function CartItem() {
  return (
    <div className="flex gap-4 py-4">
      <div className="shrink size-32 overflow-hidden">
        <img src={kirin} alt="kirin" />
      </div>
      <div className="grow flex flex-col">
        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="font-medium">Beer Kirin Bottle</h3>
            <p className="text-sm text-gray-400">12 x 600 ml./carton</p>
            <p className="text-sm text-gray-400">฿1,178.00</p>
          </div>
          <p className="font-medium">฿2,356.00</p>
        </div>
        <div className="mt-4 flex gap-4 items-center">
          <button className="size-8 border border-gray-200 rounded-lg">-</button>
          <span>2</span>
          <button className="size-8 border border-gray-200 rounded-lg">+</button>
        </div>
      </div>
    </div>
  );
}
