'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingCart, Truck, Utensils, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cart';

type OrderType = 'DELIVERY' | 'DINE_IN' | 'TAKEAWAY';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const [orderType, setOrderType] = useState<OrderType>('DELIVERY');
  const [promoCode, setPromoCode] = useState('');

  const subtotal = items.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);
  const deliveryFee = orderType === 'DELIVERY' ? (subtotal >= 1500 ? 0 : 200) : 0;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-surface-page flex items-center justify-center">
        <div className="text-center px-4">
          <ShoppingCart size={80} className="mx-auto mb-6 text-gray-300" />
          <h1 className="font-display text-4xl text-brand-black mb-4 tracking-wide">YOUR CART IS EMPTY</h1>
          <p className="text-gray-600 mb-8 text-lg">Looks like you haven&apos;t added anything yet!</p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 font-display text-xl px-8 py-4 bg-brand-red text-white border-3 border-brand-black rounded shadow-comic-lg hover:shadow-comic-hover hover:-translate-y-1 transition-all tracking-wider"
          >
            BROWSE MENU
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-page">
      {/* Header */}
      <div className="bg-brand-black py-6 border-b-4 border-brand-red">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/menu" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4">
            <ArrowLeft size={18} />
            <span className="font-body">Back to Menu</span>
          </Link>
          <h1 className="font-display text-4xl text-brand-red tracking-wider">YOUR CART</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl tracking-wide">
                {items.length} ITEM{items.length > 1 ? 'S' : ''}
              </h2>
              <button
                onClick={clearCart}
                className="font-body text-sm text-gray-500 hover:text-brand-red transition-colors flex items-center gap-1"
              >
                <Trash2 size={14} /> Clear All
              </button>
            </div>

            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="bg-white border-3 border-brand-black rounded shadow-comic p-4 flex items-center gap-4">
                  {/* Item icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-red/10 to-brand-yellow/10 rounded border-2 border-gray-200 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-2xl text-brand-red/30">{item.menuItem.name.charAt(0)}</span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg truncate">{item.menuItem.name}</h3>
                    {item.menuItem.nameAr && (
                      <p className="font-arabic text-sm text-gray-500" dir="rtl">{item.menuItem.nameAr}</p>
                    )}
                    <p className="font-display text-brand-red mt-1">{item.menuItem.price} DZD</p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center border-2 border-brand-black rounded overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 font-display text-lg min-w-[40px] text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Total + Remove */}
                  <div className="text-right flex-shrink-0">
                    <p className="font-display text-xl text-brand-red">{item.menuItem.price * item.quantity} DZD</p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-brand-red transition-colors mt-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* Order Type */}
              <div className="bg-white border-3 border-brand-black rounded shadow-comic p-6">
                <h3 className="font-display text-xl mb-4 tracking-wide">ORDER TYPE</h3>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { type: 'DELIVERY' as const, icon: Truck, label: 'Delivery' },
                    { type: 'DINE_IN' as const, icon: Utensils, label: 'Dine In' },
                    { type: 'TAKEAWAY' as const, icon: ShoppingBag, label: 'Takeaway' },
                  ]).map(opt => (
                    <button
                      key={opt.type}
                      onClick={() => setOrderType(opt.type)}
                      className={`flex flex-col items-center gap-1 py-3 rounded border-2 font-display text-sm transition-all ${
                        orderType === opt.type
                          ? 'border-brand-red bg-brand-red/5 text-brand-red shadow-comic-red'
                          : 'border-gray-200 text-gray-500 hover:border-gray-400'
                      }`}
                    >
                      <opt.icon size={20} />
                      {opt.label.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Promo Code */}
              <div className="bg-white border-3 border-brand-black rounded shadow-comic p-6">
                <h3 className="font-display text-xl mb-4 tracking-wide">PROMO CODE</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={e => setPromoCode(e.target.value)}
                    placeholder="Enter code..."
                    className="flex-1 px-3 py-2 border-2 border-gray-200 rounded font-body focus:outline-none focus:border-brand-red"
                  />
                  <button className="px-4 py-2 bg-brand-black text-white font-display rounded border-2 border-brand-black hover:bg-brand-red transition-colors tracking-wide">
                    APPLY
                  </button>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-white border-3 border-brand-black rounded shadow-comic-lg p-6">
                <h3 className="font-display text-xl mb-4 tracking-wide">ORDER SUMMARY</h3>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between font-body">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-display">{subtotal} DZD</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-display">
                      {deliveryFee === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `${deliveryFee} DZD`
                      )}
                    </span>
                  </div>
                  {subtotal < 1500 && orderType === 'DELIVERY' && (
                    <p className="text-xs text-gray-500 bg-brand-yellow/10 p-2 rounded">
                      Add {1500 - subtotal} DZD more for free delivery!
                    </p>
                  )}
                </div>

                <div className="panel-divider my-4" />

                <div className="flex justify-between items-center mb-6">
                  <span className="font-display text-xl">TOTAL</span>
                  <span className="font-display text-3xl text-brand-red">{total} DZD</span>
                </div>

                <button className="w-full font-display text-xl py-4 bg-brand-red text-white border-3 border-brand-black rounded shadow-comic-lg hover:shadow-comic-hover hover:-translate-y-0.5 transition-all tracking-wider active:translate-y-0 active:shadow-comic">
                  PLACE ORDER
                </button>

                <p className="text-center text-sm text-gray-500 mt-3 font-body">
                  Cash on delivery available
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
