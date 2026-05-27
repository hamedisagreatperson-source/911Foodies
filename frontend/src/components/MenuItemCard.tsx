'use client';

import { useState } from 'react';
import { Plus, Minus, Flame, Leaf, Star } from 'lucide-react';
import { MenuItem } from '@/types/menu';
import { useCartStore } from '@/store/cart';

interface MenuItemCardProps {
  item: MenuItem;
  compact?: boolean;
}

export default function MenuItemCard({ item, compact }: MenuItemCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore(s => s.addItem);

  const handleAdd = () => {
    addItem(item, quantity);
    setAdded(true);
    setQuantity(1);
    setTimeout(() => setAdded(false), 800);
  };

  if (compact) {
    return (
      <div className="bg-white border-3 border-brand-black rounded shadow-comic hover:shadow-comic-lg hover:-translate-y-1 transition-all duration-200 p-4 flex justify-between items-center gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg text-brand-black truncate">{item.name}</h3>
            {item.isSpicy && <Flame size={14} className="text-brand-red flex-shrink-0" />}
            {item.isVegetarian && <Leaf size={14} className="text-green-600 flex-shrink-0" />}
            {item.isNew && (
              <span className="text-[10px] font-display bg-brand-yellow text-brand-black px-1.5 py-0.5 border border-brand-black rounded animate-stamp flex-shrink-0">
                NEW!
              </span>
            )}
          </div>
          {item.nameAr && (
            <p className="font-arabic text-sm text-gray-500 truncate" dir="rtl">{item.nameAr}</p>
          )}
          <p className="text-sm text-gray-600 truncate">{item.description}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="font-display text-xl text-brand-red whitespace-nowrap">
            {item.price} <span className="text-sm font-body text-gray-500">DZD</span>
          </span>
          <button
            onClick={handleAdd}
            className={`p-2 rounded border-2 border-brand-black transition-all ${
              added
                ? 'bg-green-500 text-white shadow-none animate-comic-pop'
                : 'bg-brand-red text-white shadow-comic hover:shadow-comic-hover hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
            }`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border-3 border-brand-black rounded shadow-comic hover:shadow-comic-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden group ${added ? 'animate-comic-pop' : ''}`}>
      {/* Image area / placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-brand-red/10 to-brand-yellow/10 halftone-bg flex items-center justify-center overflow-hidden">
        <span className="font-display text-6xl text-brand-red/20 select-none">
          {item.name.charAt(0)}
        </span>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {item.isNew && (
            <span className="comic-stamp text-xs py-1 px-2 animate-stamp">NEW!</span>
          )}
          {item.isSpicy && (
            <span className="inline-flex items-center gap-1 bg-brand-red text-white text-xs font-display px-2 py-1 border-2 border-brand-black rounded shadow-comic">
              <Flame size={12} /> HOT
            </span>
          )}
          {item.isVegetarian && (
            <span className="inline-flex items-center gap-1 bg-green-500 text-white text-xs font-display px-2 py-1 border-2 border-brand-black rounded shadow-comic">
              <Leaf size={12} /> VEG
            </span>
          )}
        </div>

        {item.originalPrice && (
          <div className="absolute top-2 right-2 bg-brand-yellow text-brand-black font-display text-sm px-2 py-1 border-2 border-brand-black rounded shadow-comic transform rotate-3">
            -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display text-xl text-brand-black leading-tight">{item.name}</h3>
          {item.rating > 0 && (
            <div className="flex items-center gap-1 text-sm flex-shrink-0">
              <Star size={14} className="fill-brand-yellow text-brand-yellow" />
              <span className="font-display">{item.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {item.nameAr && (
          <p className="font-arabic text-sm text-gray-500 mb-1" dir="rtl">{item.nameAr}</p>
        )}

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>

        {/* Price + Add to Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-2xl text-brand-red">{item.price}</span>
            <span className="text-sm font-body text-gray-500 ml-1">DZD</span>
            {item.originalPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">{item.originalPrice}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center border-2 border-brand-black rounded overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1.5 hover:bg-gray-100 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="px-3 font-display text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-1.5 hover:bg-gray-100 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`font-display text-sm px-4 py-2 rounded border-2 border-brand-black transition-all uppercase tracking-wider ${
                added
                  ? 'bg-green-500 text-white shadow-none'
                  : 'bg-brand-red text-white shadow-comic hover:shadow-comic-hover hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
              }`}
            >
              {added ? 'ADDED!' : 'ADD'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
