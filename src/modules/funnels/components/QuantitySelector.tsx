import { Minus, Plus } from 'lucide-react';
import { type ChangeEvent, useState } from 'react';

export interface QSProps {
  onChange: (qtt: number) => void;
  initial: number;
}

export function QuantitySelector({ initial = 0, onChange }: QSProps) {
  const [quantity, setQuantity] = useState(initial);

  const increment = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    onChange?.(newQty);
  };

  const decrement = () => {
    if (quantity > 0) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      onChange?.(newQty);
    }
  };

  // Manual input
  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      // allow only digits
      const num = Number(value) || 1;
      setQuantity(num);
      onChange?.(num);
    }
  };

  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        data-testid="modules-funnels-components-quantityselector--button--button"
        type="button"
        onClick={decrement}
        className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-300 ${quantity > 0 ? 'bg-cyan-200 text-white' : 'bg-gray-200 '}`}
      >
        <Minus />
      </button>

      <input
        data-testid="modules-funnels-components-quantityselector--input--number"
        type="number"
        min="0"
        step="1"
        onChange={handleInput}
        value={quantity}
        className="w-16 text-center border border-gray-300 rounded py-1"
      />

      <button
        data-testid="modules-funnels-components-quantityselector--button--button"
        type="button"
        onClick={increment}
        className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-300 ${quantity > 0 ? 'bg-cyan-600 text-white' : 'bg-gray-200 '}`}
      >
        <Plus />
      </button>
    </div>
  );
}
