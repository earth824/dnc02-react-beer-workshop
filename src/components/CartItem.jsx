import { formatPrice } from '../utils/format';

export default function CartItem({ product, quantity, onIncrease, onDecrease }) {
  return (
    <div className="flex gap-4 py-4">
      <div className="shrink size-32 overflow-hidden">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="grow flex flex-col">
        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="font-medium">{product.name}</h3>
            <p className="text-sm text-gray-400">{product.description}</p>
            <p className="text-sm text-gray-400">{formatPrice(product.price)}</p>
          </div>
          <p className="font-medium">{formatPrice(product.price * quantity)}</p>
        </div>
        <div className="mt-4 flex gap-4 items-center">
          <button
            className="size-8 border border-gray-200 rounded-lg"
            onClick={onDecrease}
          >
            -
          </button>
          <span>{quantity}</span>
          <button
            className="size-8 border border-gray-200 rounded-lg"
            onClick={onIncrease}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
