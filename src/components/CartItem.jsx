// ============================================================
// LAB 1 — JSX & Components
// ============================================================
// Move one cart item block from App.jsx here.
// ============================================================

// ============================================================
// LAB 2 — Props
// ============================================================
// Accept product and quantity as props. Replace all hardcoded values.
// ============================================================

// ============================================================
// LAB 4 — State & Events
// ============================================================
// Accept and wire up onIncrease and onDecrease callbacks.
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
