import { useState } from 'react';
import { products } from './data/products';
import CartList from './components/CartList';
import PromoCode from './components/PromoCode';
import OrderSummary from './components/OrderSummary';

const SHIPPING = 100;
const VALID_PROMO = 'FIRST20';
const DISCOUNT_RATE = 0.2;

const initialItems = [
  { product: products[0], quantity: 2 },
  { product: products[1], quantity: 1 },
  { product: products[2], quantity: 1 },
];

export default function App() {
  const [cartItems, setCartItems] = useState(initialItems);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = appliedPromo === VALID_PROMO ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount + SHIPPING;

  function handleIncrease(productId) {
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function handleDecrease(productId) {
    setCartItems(prev =>
      prev
        .map(item =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  function handleApplyPromo() {
    setAppliedPromo(promoInput.trim());
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex gap-8">
        <div className="flex-2">
          {cartItems.length === 0 ? (
            <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
              <h3 className="font-medium">Shopping Cart (0 items)</h3>
              <p className="text-gray-400 text-center py-8">Your cart is empty</p>
            </div>
          ) : (
            <CartList
              items={cartItems}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
            />
          )}
        </div>
        <div className="flex-1">
          <div className="flex flex-col gap-6">
            <PromoCode
              value={promoInput}
              onChange={setPromoInput}
              onApply={handleApplyPromo}
            />
            <OrderSummary
              subtotal={subtotal}
              discount={discount}
              shipping={SHIPPING}
              total={total}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
