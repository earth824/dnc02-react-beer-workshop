// ============================================================
// LAB 3 — Lists & Keys
// ============================================================
// This component receives an array of cart items and renders
// a <CartItem /> for each one using .map().
//
// TODO 1: Accept props: { items }
//   export default function CartList({ items })
//
// TODO 2: Use .map() to render a <CartItem> for each item.
//         Use item.product.id as the key prop:
//
//   {items.map((item) => (
//     <CartItem
//       key={item.product.id}
//       product={item.product}
//       quantity={item.quantity}
//     />
//   ))}
//
// TODO 3: Replace the hardcoded "(3 items)" with the live count:
//   ({items.length} items)
//
// ============================================================
// LAB 4 — State & Events (continued)
// ============================================================
// TODO 4: Also accept onIncrease and onDecrease from props:
//   export default function CartList({ items, onIncrease, onDecrease })
//
// TODO 5: Pass the callbacks through to each <CartItem>:
//   <CartItem
//     key={item.product.id}
//     product={item.product}
//     quantity={item.quantity}
//     onIncrease={() => onIncrease(item.product.id)}
//     onDecrease={() => onDecrease(item.product.id)}
//   />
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
