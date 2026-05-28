'use client';

import { CheckCircle, Clock, MapPin, DollarSign } from 'lucide-react';

const deliveryHistory = [
  { id: '1', orderId: '911-0039', customer: 'Fatima Z.', address: 'Hai El Moudjahidine', total: 800, time: '28 min', completedAt: '45 min ago' },
  { id: '2', orderId: '911-0035', customer: 'Kamel S.', address: 'Centre-ville', total: 1200, time: '22 min', completedAt: '2h ago' },
  { id: '3', orderId: '911-0032', customer: 'Leila B.', address: 'Cité CNEP', total: 2400, time: '35 min', completedAt: '4h ago' },
  { id: '4', orderId: '911-0028', customer: 'Rami A.', address: 'Rue de la Liberté', total: 950, time: '18 min', completedAt: '6h ago' },
  { id: '5', orderId: '911-0025', customer: 'Sonia D.', address: 'Hai El Badr', total: 1750, time: '32 min', completedAt: 'Yesterday' },
  { id: '6', orderId: '911-0021', customer: 'Tarek M.', address: 'Route de Tebessa', total: 1100, time: '40 min', completedAt: 'Yesterday' },
  { id: '7', orderId: '911-0018', customer: 'Wafa K.', address: 'Cité 500 logements', total: 680, time: '15 min', completedAt: 'Yesterday' },
];

export default function HistoryPage() {
  const totalEarnings = deliveryHistory.reduce((s, d) => s + d.total, 0);
  const avgTime = Math.round(deliveryHistory.reduce((s, d) => s + parseInt(d.time), 0) / deliveryHistory.length);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-brand-black tracking-wide">DELIVERY HISTORY</h1>
        <p className="font-body font-bold text-gray-500 mt-1">Your completed deliveries</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="stat-card stat-card-green">
          <CheckCircle size={24} className="text-brand-green" />
          <p className="font-display text-2xl mt-2">{deliveryHistory.length}</p>
          <p className="font-body font-bold text-sm text-gray-500">Total Deliveries</p>
        </div>
        <div className="stat-card stat-card-orange">
          <Clock size={24} className="text-brand-orange" />
          <p className="font-display text-2xl mt-2">{avgTime} min</p>
          <p className="font-body font-bold text-sm text-gray-500">Avg. Time</p>
        </div>
        <div className="stat-card stat-card-yellow">
          <DollarSign size={24} className="text-brand-yellow" />
          <p className="font-display text-2xl mt-2">{totalEarnings.toLocaleString()} DZD</p>
          <p className="font-body font-bold text-sm text-gray-500">Total Delivered</p>
        </div>
      </div>

      {/* History list */}
      <div className="space-y-2">
        {deliveryHistory.map(d => (
          <div key={d.id} className="comic-card p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-brand-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle size={20} className="text-brand-green" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-brand-red font-bold">{d.orderId}</span>
                <span className="font-display text-sm">{d.customer}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={12} /> <span className="font-body font-bold truncate">{d.address}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-display text-sm text-brand-red">{d.total} DZD</p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Clock size={10} /> <span>{d.time}</span>
              </div>
              <p className="text-xs text-gray-300 font-body">{d.completedAt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
