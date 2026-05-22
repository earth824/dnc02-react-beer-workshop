import CartItem from './CartItem';

export default function CartList({ items, onIncrease, onDecrease }) {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
      <h3 className="font-medium">Shopping Cart ({items.length} items)</h3>
      <div className="divide-y divide-gray-200">
        {items.map((item) => (
          <CartItem
            key={item.product.id}
            product={item.product}
            quantity={item.quantity}
            onIncrease={() => onIncrease(item.product.id)}
            onDecrease={() => onDecrease(item.product.id)}
          />
        ))}
      </div>
    </div>
  );
}
