'use client';

import { Package, Truck, CheckCircle, DollarSign, Star } from 'lucide-react';
import Link from 'next/link';

const stats = [
  { label: 'Available', value: '3', icon: Package, color: 'stat-card-yellow', iconColor: 'text-brand-yellow' },
  { label: 'My Active', value: '1', icon: Truck, color: 'stat-card-blue', iconColor: 'text-brand-blue-bright' },
  { label: 'Completed Today', value: '7', icon: CheckCircle, color: 'stat-card-green', iconColor: 'text-brand-green' },
  { label: 'Earnings Today', value: '2,100 DZD', icon: DollarSign, color: 'stat-card-orange', iconColor: 'text-brand-orange' },
];

export default function DeliveryDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-brand-black tracking-wide">DRIVER DASHBOARD</h1>
        <p className="font-body font-bold text-gray-500 mt-1">Welcome back, Driver</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.color}`}>
            <s.icon size={28} className={s.iconColor} />
            <p className="font-display text-2xl mt-2">{s.value}</p>
            <p className="font-body font-bold text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link href="/delivery/available"
          className="bg-gradient-to-br from-brand-yellow to-brand-orange text-white p-6 rounded-xl border-3 border-brand-black shadow-comic card-float text-center">
          <Package size={36} className="mx-auto mb-3" />
          <span className="font-display text-lg tracking-wide">VIEW AVAILABLE ORDERS</span>
          <p className="font-body font-bold text-sm text-white/80 mt-1">3 orders waiting</p>
        </Link>
        <Link href="/delivery/active"
          className="bg-gradient-to-br from-brand-blue-bright to-brand-cyan text-white p-6 rounded-xl border-3 border-brand-black shadow-comic card-float text-center">
          <Truck size={36} className="mx-auto mb-3" />
          <span className="font-display text-lg tracking-wide">MY ACTIVE DELIVERIES</span>
          <p className="font-body font-bold text-sm text-white/80 mt-1">1 delivery in progress</p>
        </Link>
      </div>

      {/* Current Delivery */}
      <div className="comic-card p-6">
        <h2 className="font-display text-xl tracking-wide mb-4 flex items-center gap-2">
          <Truck size={20} className="text-brand-blue-bright" /> CURRENT DELIVERY
        </h2>
        <div className="bg-gradient-to-r from-brand-blue-bright/5 to-brand-cyan/5 rounded-xl p-5 border-2 border-brand-blue-bright/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="font-mono text-sm text-brand-red font-bold">911-0042</span>
              <h3 className="font-display text-lg mt-1">Ahmed B.</h3>
            </div>
            <span className="font-display text-xs bg-brand-blue-bright/20 text-brand-blue-bright px-3 py-1 rounded-full">ON THE WAY</span>
          </div>

          {/* Progress steps */}
          <div className="flex items-center gap-2 mb-4">
            {['Claimed', 'Picked Up', 'On The Way', 'Delivered'].map((step, i) => (
              <div key={i} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-xs border-2 ${
                  i < 3 ? 'bg-brand-green text-white border-brand-green' : 'bg-gray-100 text-gray-400 border-gray-200'
                }`}>
                  {i < 3 ? '✓' : i + 1}
                </div>
                {i < 3 && <div className={`flex-1 h-1 rounded ${i < 2 ? 'bg-brand-green' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-display text-xs text-gray-500">ITEMS</span>
              <p className="font-body font-bold">American Burger x2, Heaven Fries</p>
            </div>
            <div>
              <span className="font-display text-xs text-gray-500">ADDRESS</span>
              <p className="font-body font-bold">Rue 20 Août, Aïn Beïda</p>
            </div>
            <div>
              <span className="font-display text-xs text-gray-500">TOTAL</span>
              <p className="font-display text-xl text-brand-red">1,950 DZD</p>
            </div>
            <div>
              <span className="font-display text-xs text-gray-500">PHONE</span>
              <a href="tel:0551234567" className="font-display text-brand-blue-bright">055-123-4567</a>
            </div>
          </div>

          <button className="w-full btn-comic btn-comic-red mt-4 py-3 text-lg tracking-wider">
            <CheckCircle size={20} /> MARK AS DELIVERED
          </button>
        </div>
      </div>

      {/* Today's performance */}
      <div className="comic-card p-6">
        <h2 className="font-display text-xl tracking-wide mb-4 flex items-center gap-2">
          <Star size={20} className="text-brand-yellow" /> TODAY&apos;S PERFORMANCE
        </h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-display text-3xl text-brand-green">7</p>
            <p className="font-body font-bold text-sm text-gray-500">Deliveries</p>
          </div>
          <div>
            <p className="font-display text-3xl text-brand-orange">28 min</p>
            <p className="font-body font-bold text-sm text-gray-500">Avg. Time</p>
          </div>
          <div>
            <p className="font-display text-3xl text-brand-yellow">4.9</p>
            <p className="font-body font-bold text-sm text-gray-500">Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
}
