// ============================================================
// LAB 3 — Lists & Keys
// ============================================================
// TODO 1: Accept { items } as props
// TODO 2: Render a <CartItem /> for each item using .map()
//         Use item.product.id as the key prop
// TODO 3: Replace "(3 items)" with the live items.length count
// ============================================================

// ============================================================
// LAB 4 — State & Events (continued)
// ============================================================
// TODO 4: Also accept onIncrease and onDecrease as props
// TODO 5: Pass them through to each <CartItem /> using arrow functions
// ============================================================

import CartItem from './CartItem';

export default function CartList() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
      <h3 className="font-medium">Shopping Cart (3 items)</h3>
      <div className="divide-y divide-gray-200">
        {/* TODO: replace this placeholder with .map() */}
        <CartItem />
      </div>
    </div>
  );
}
