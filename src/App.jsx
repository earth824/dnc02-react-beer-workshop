import kirin from './assets/kirin.jpg';
import budweiser from './assets/budweiser.jpg';
import sapporo from './assets/sapporo.jpg';

// ============================================================
// LAB 1 — JSX & Components
// ============================================================
// Break this monolith into reusable React components.
// Shell files are ready in src/components/.
// ============================================================

// ============================================================
// LAB 2 — Props
// ============================================================
// Drive CartItem with data from src/data/products.js
// ============================================================

// ============================================================
// LAB 3 — Lists & Keys
// ============================================================
// Render cart items dynamically from an array using .map()
// ============================================================

// ============================================================
// LAB 4 — State & Events
// ============================================================
// Make the +/- buttons functional with useState
// ============================================================

// ============================================================
// LAB 5 — Derived State & Conditional Rendering
// ============================================================
// Compute order totals from state. Wire up the promo code input.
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
