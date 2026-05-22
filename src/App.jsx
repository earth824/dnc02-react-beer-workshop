import kirin from './assets/kirin.jpg';
import budweiser from './assets/budweiser.jpg';
import sapporo from './assets/sapporo.jpg';

// ============================================================
// LAB 1 — JSX & Components
// ============================================================
// Component shell files are pre-created in src/components/.
// Your job:
//
// TODO 1: Open src/components/CartItem.jsx and move the
//         cart item JSX there (one item block). No props yet.
//
// TODO 2: Open src/components/PromoCode.jsx and move the
//         promo code card JSX there. No props yet.
//
// TODO 3: Open src/components/OrderSummary.jsx and move the
//         order summary card JSX there. No props yet.
//
// TODO 4: Add these imports at the top of this file:
//   import CartItem from './components/CartItem';
//   import PromoCode from './components/PromoCode';
//   import OrderSummary from './components/OrderSummary';
//
// TODO 5: Replace the 3 cart item blocks with 3 component calls:
//   <CartItem />
//   <CartItem />
//   <CartItem />
//   (All 3 show Kirin for now — we fix the data in Lab 2)
//
// TODO 6: Replace the promo code section with <PromoCode />
// TODO 7: Replace the order summary section with <OrderSummary />
//
// Goal: the UI should look identical (layout-wise) before and after.
// ============================================================

// ============================================================
// LAB 2 — Props
// ============================================================
// TODO 1: Import products data (add below the asset imports):
//   import { products } from './data/products';
//
// TODO 2: Remove the 3 image imports above (kirin, budweiser, sapporo)
//         — the image data now comes from products.js.
//
// TODO 3: Replace the 3 <CartItem /> calls with prop-passing versions:
//   <CartItem product={products[0]} quantity={2} />
//   <CartItem product={products[1]} quantity={1} />
//   <CartItem product={products[2]} quantity={1} />
// ============================================================

// ============================================================
// LAB 3 — Lists & Keys
// ============================================================
// TODO 1: Import CartList (add to imports):
//   import CartList from './components/CartList';
//
// TODO 2: Create an initialItems array just above the return statement:
//   const initialItems = [
//     { product: products[0], quantity: 2 },
//     { product: products[1], quantity: 1 },
//     { product: products[2], quantity: 1 },
//   ];
//
// TODO 3: Replace the inner card wrapper AND the 3 <CartItem /> calls
//         with a single <CartList /> (CartList already includes the card wrapper):
//
//   BEFORE (inside the left column div):
//     <div className="flex-2">
//       <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
//         <h3>Shopping Cart (3 items)</h3>
//         <div className="divide-y divide-gray-200">
//           <CartItem ... /> x3
//         </div>
//       </div>
//     </div>
//
//   AFTER:
//     <div className="flex-2">
//       <CartList items={initialItems} />
//     </div>
// ============================================================

// ============================================================
// LAB 4 — State & Events
// ============================================================
// TODO 1: Import useState (update the react import):
//   import { useState } from 'react';
//
// TODO 2: Replace the initialItems const with state:
//   const [cartItems, setCartItems] = useState([
//     { product: products[0], quantity: 2 },
//     { product: products[1], quantity: 1 },
//     { product: products[2], quantity: 1 },
//   ]);
//
// TODO 3: Write handleIncrease(productId) inside App:
//   function handleIncrease(productId) {
//     setCartItems(prev =>
//       prev.map(item =>
//         item.product.id === productId
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   }
//
// TODO 4: Write handleDecrease(productId) inside App:
//   - Decrement quantity by 1
//   - If quantity reaches 0, remove that item using .filter()
//
// TODO 5: Pass handlers to <CartList>:
//   <CartList
//     items={cartItems}
//     onIncrease={handleIncrease}
//     onDecrease={handleDecrease}
//   />
// ============================================================

// ============================================================
// LAB 5 — Derived State & Conditional Rendering
// ============================================================
// TODO 1: Compute subtotal (no useState needed — derive from cartItems):
//   const subtotal = cartItems.reduce(
//     (sum, item) => sum + item.product.price * item.quantity,
//     0
//   );
//
// TODO 2: Add a shipping constant:
//   const SHIPPING = 100;
//
// TODO 3: Add promo code state:
//   const [promoCode, setPromoCode] = useState('');
//
// TODO 4: Compute discount:
//   const discount = promoCode === 'FIRST20' ? subtotal * 0.2 : 0;
//
// TODO 5: Compute total:
//   const total = subtotal - discount + SHIPPING;
//
// TODO 6: Show "Your cart is empty" when cartItems is empty:
//   {cartItems.length === 0
//     ? <p className="text-gray-400 text-center py-8">Your cart is empty</p>
//     : <CartList items={cartItems} onIncrease={handleIncrease} onDecrease={handleDecrease} />
//   }
//
// TODO 7: Pass computed values to <OrderSummary>:
//   <OrderSummary
//     subtotal={subtotal}
//     discount={discount}
//     shipping={SHIPPING}
//     total={total}
//   />
//
// TODO 8: Pass promo code state to <PromoCode>:
//   <PromoCode
//     value={promoCode}
//     onChange={setPromoCode}
//     onApply={() => {}}
//   />
// ============================================================

export default function App() {
  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex gap-8">
        <div className="flex-2">
          <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
            <h3 className="font-medium">Shopping Cart (3 items)</h3>
            <div className="divide-y divide-gray-200">
              {/* --- Cart Item: Kirin --- */}
              <div className="flex gap-4 py-4">
                <div className="shrink size-32 overflow-hidden">
                  <img src={kirin} alt="kirin" />
                </div>
                <div className="grow flex flex-col">
                  <div className="flex justify-between">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-medium">Beer Kirin Bottle</h3>
                      <p className="text-sm text-gray-400">
                        12 x 600 ml./carton
                      </p>
                      <p className="text-sm text-gray-400">฿1,178.00</p>
                    </div>
                    <p className="font-medium">฿2,356.00</p>
                  </div>
                  <div className="mt-4 flex gap-4 items-center">
                    <button className="size-8 border border-gray-200 rounded-lg">
                      -
                    </button>
                    <span>2</span>
                    <button className="size-8 border border-gray-200 rounded-lg">
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* --- Cart Item: Budweiser --- */}
              <div className="flex gap-4 py-4">
                <div className="shrink size-32 overflow-hidden">
                  <img src={budweiser} alt="budweiser" />
                </div>
                <div className="grow flex flex-col">
                  <div className="flex justify-between">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-medium">Beer Budweiser Large Bottle</h3>
                      <p className="text-sm text-gray-400">
                        12 x 610 ml./carton
                      </p>
                      <p className="text-sm text-gray-400">฿895.00</p>
                    </div>
                    <p className="font-medium">฿895.00</p>
                  </div>
                  <div className="mt-4 flex gap-4 items-center">
                    <button className="size-8 border border-gray-200 rounded-lg">
                      -
                    </button>
                    <span>1</span>
                    <button className="size-8 border border-gray-200 rounded-lg">
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* --- Cart Item: Sapporo --- */}
              <div className="flex gap-4 py-4">
                <div className="shrink size-32 overflow-hidden">
                  <img src={sapporo} alt="sapporo" />
                </div>
                <div className="grow flex flex-col">
                  <div className="flex justify-between">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-medium">Sapporo Beer Bottle</h3>
                      <p className="text-sm text-gray-400">
                        12 x 640 ml./carton
                      </p>
                      <p className="text-sm text-gray-400">฿1,740.00</p>
                    </div>
                    <p className="font-medium">฿1,740.00</p>
                  </div>
                  <div className="mt-4 flex gap-4 items-center">
                    <button className="size-8 border border-gray-200 rounded-lg">
                      -
                    </button>
                    <span>1</span>
                    <button className="size-8 border border-gray-200 rounded-lg">
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex flex-col gap-6">
            {/* --- Promo Code Section --- */}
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

            {/* --- Order Summary Section --- */}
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
          </div>
        </div>
      </div>
    </div>
  );
}
