import CartItem from './CartItem';

export default function CartList() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6">
      <h3 className="font-medium">Shopping Cart (3 items)</h3>
      <div className="divide-y divide-gray-200">
        <CartItem />
      </div>
    </div>
  );
}
