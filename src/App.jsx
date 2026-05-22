import kirin from './assets/kirin.jpg';
import budweiser from './assets/budweiser.jpg';
import sapporo from './assets/sapporo.jpg';

// ============================================================
// LAB 1 — JSX & Components
// ============================================================
// Shell files are pre-created in src/components/.
//
// TODO 1: Move the cart item JSX into CartItem.jsx
// TODO 2: Move the promo code JSX into PromoCode.jsx
// TODO 3: Move the order summary JSX into OrderSummary.jsx
// TODO 4: Import all 3 components in App.jsx
// TODO 5: Use <CartItem /> x3 to replace the 3 cart item blocks
// TODO 6: Replace the promo code section with <PromoCode />
// TODO 7: Replace the order summary section with <OrderSummary />
//
// Goal: UI looks identical before and after.
// ============================================================

// ============================================================
// LAB 2 — Props
// ============================================================
// TODO 1: Import { products } from './data/products'
// TODO 2: Remove the 3 image imports (kirin, budweiser, sapporo)
// TODO 3: Pass product and quantity as props to each <CartItem />
// ============================================================

// ============================================================
// LAB 3 — Lists & Keys
// ============================================================
// TODO 1: Import CartList from './components/CartList'
// TODO 2: Create an initialItems array (each item: { product, quantity })
// TODO 3: Replace the left column content with <CartList items={initialItems} />
// ============================================================

// ============================================================
// LAB 4 — State & Events
// ============================================================
// TODO 1: Import useState from 'react'
// TODO 2: Convert initialItems to useState
// TODO 3: Write handleIncrease(productId) — uses setCartItems + .map()
// TODO 4: Write handleDecrease(productId) — removes item when quantity hits 0
// TODO 5: Pass onIncrease and onDecrease to <CartList />
// ============================================================

// ============================================================
// LAB 5 — Derived State & Conditional Rendering
// ============================================================
// TODO 1: Compute subtotal using .reduce() on cartItems
// TODO 2: Add const SHIPPING = 100
// TODO 3: Add promoCode state with useState
// TODO 4: Compute discount (20% if promoCode === 'FIRST20')
// TODO 5: Compute total = subtotal - discount + SHIPPING
// TODO 6: Conditionally render "cart is empty" or <CartList />
// TODO 7: Pass subtotal, discount, shipping, total to <OrderSummary />
// TODO 8: Pass promoCode state to <PromoCode />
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
