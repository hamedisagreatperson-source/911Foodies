'use client';

import { useState } from 'react';
import { Truck, CheckCircle, MapPin, User, Phone, Package } from 'lucide-react';

interface Delivery {
  id: string;
  orderId: string;
  customer: string;
  address: string;
  driver: string | null;
  driverPhone: string | null;
  claimedBy: string[];
  status: 'PENDING' | 'CLAIMED' | 'PICKED_UP' | 'ON_THE_WAY' | 'DELIVERED' | 'ARCHIVED';
  items: string;
  total: number;
  createdAt: string;
}

const sampleDeliveries: Delivery[] = [
  { id: 'd1', orderId: '911-0042', customer: 'Ahmed B.', address: 'Rue 20 Août, Aïn Beïda', driver: 'Karim D.', driverPhone: '0555123456', claimedBy: ['Karim D.'], status: 'ON_THE_WAY', items: 'American Burger x2, Heaven Fries', total: 1950, createdAt: '5 min ago' },
  { id: 'd2', orderId: '911-0041', customer: 'Sara M.', address: 'Cité 500 logements', driver: null, driverPhone: null, claimedBy: [], status: 'PENDING', items: 'Pepperoni Pizza, Cesar Salad', total: 1400, createdAt: '12 min ago' },
  { id: 'd3', orderId: '911-0040', customer: 'Youssef K.', address: 'Centre-ville, Aïn Beïda', driver: 'Nassim R.', driverPhone: '0666234567', claimedBy: ['Nassim R.', 'Yacine H.'], status: 'PICKED_UP', items: 'Mixed Tacos x3', total: 2100, createdAt: '20 min ago' },
  { id: 'd4', orderId: '911-0039', customer: 'Fatima Z.', address: 'Hai El Moudjahidine', driver: 'Karim D.', driverPhone: '0555123456', claimedBy: ['Karim D.'], status: 'DELIVERED', items: 'Chicken Alfredo', total: 800, createdAt: '45 min ago' },
  { id: 'd5', orderId: '911-0038', customer: 'Mourad T.', address: 'Route de Constantine', driver: null, driverPhone: null, claimedBy: ['Yacine H.', 'Karim D.'], status: 'CLAIMED', items: '911 Pasta, Garlic Bread', total: 1300, createdAt: '1h ago' },
];

const statusStyles: Record<string, { bg: string; text: string }> = {
  PENDING: { bg: 'bg-gray-100', text: 'text-gray-600' },
  CLAIMED: { bg: 'bg-brand-yellow/10', text: 'text-brand-orange' },
  PICKED_UP: { bg: 'bg-brand-blue-bright/10', text: 'text-brand-blue-bright' },
  ON_THE_WAY: { bg: 'bg-brand-purple/10', text: 'text-brand-purple' },
  DELIVERED: { bg: 'bg-brand-green/10', text: 'text-brand-green' },
  ARCHIVED: { bg: 'bg-gray-50', text: 'text-gray-400' },
};

export default function DeliveriesPage() {
  const [deliveries, setDeliveries] = useState(sampleDeliveries);
  const [filter, setFilter] = useState('active');

  const filtered = deliveries.filter(d => {
    if (filter === 'active') return !['DELIVERED', 'ARCHIVED'].includes(d.status);
    if (filter === 'completed') return d.status === 'DELIVERED';
    if (filter === 'archived') return d.status === 'ARCHIVED';
    return true;
  });

  const archiveDelivery = (id: string) => {
    setDeliveries(ds => ds.map(d => d.id === id ? { ...d, status: 'ARCHIVED' as const } : d));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-brand-black tracking-wide">DELIVERIES</h1>
        <p className="font-body font-bold text-gray-500 mt-1">Monitor delivery assignments and tracking</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Pending', count: deliveries.filter(d => d.status === 'PENDING').length, color: 'stat-card-yellow' },
          { label: 'In Progress', count: deliveries.filter(d => ['CLAIMED', 'PICKED_UP', 'ON_THE_WAY'].includes(d.status)).length, color: 'stat-card-purple' },
          { label: 'Delivered', count: deliveries.filter(d => d.status === 'DELIVERED').length, color: 'stat-card-green' },
          { label: 'Drivers Active', count: 3, color: 'stat-card-blue' },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.color}`}>
            <p className="font-display text-2xl">{s.count}</p>
            <p className="font-body font-bold text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {['active', 'completed', 'archived', 'all'].map(t => (
          <button key={t} onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-full font-display text-sm border-2 transition-all ${
              filter === t ? 'bg-brand-black text-white border-brand-black' : 'bg-white text-gray-500 border-gray-200 hover:border-brand-black'
            }`}>
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Deliveries */}
      <div className="space-y-3">
        {filtered.map(d => {
          const style = statusStyles[d.status];
          return (
            <div key={d.id} className="comic-card p-5">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${style.bg} flex-shrink-0`}>
                  {d.status === 'DELIVERED' ? <CheckCircle size={24} className={style.text} /> : <Truck size={24} className={style.text} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm text-brand-red font-bold">{d.orderId}</span>
                    <span className={`font-display text-[11px] px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>
                      {d.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                    <div className="flex items-center gap-2 text-sm">
                      <User size={14} className="text-gray-400" />
                      <span className="font-display">{d.customer}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin size={14} className="text-gray-400" />
                      <span className="font-body font-bold text-gray-600">{d.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Package size={14} className="text-gray-400" />
                      <span className="font-body font-bold text-gray-600 truncate">{d.items}</span>
                    </div>
                    <div className="font-display text-sm text-brand-red">{d.total} DZD</div>
                  </div>

                  {/* Driver info + claims */}
                  <div className="mt-3 flex items-center gap-4 flex-wrap">
                    {d.driver ? (
                      <div className="flex items-center gap-2 bg-brand-green/10 rounded-full px-3 py-1">
                        <Truck size={14} className="text-brand-green" />
                        <span className="font-display text-sm text-brand-green">{d.driver}</span>
                        {d.driverPhone && (
                          <a href={`tel:${d.driverPhone}`} className="ml-1">
                            <Phone size={12} className="text-brand-green" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="font-display text-sm text-gray-400">No driver assigned</span>
                    )}

                    {d.claimedBy.length > 0 && (
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-400 font-display">CLAIMED BY:</span>
                        {d.claimedBy.map((name, i) => (
                          <span key={i} className="font-display text-xs bg-brand-yellow/20 text-brand-orange px-2 py-0.5 rounded-full">
                            {name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 flex-shrink-0">
                  <span className="text-xs text-gray-400 font-body font-bold">{d.createdAt}</span>
                  {d.status === 'DELIVERED' && (
                    <button onClick={() => archiveDelivery(d.id)}
                      className="btn-comic btn-comic-white px-3 py-1 text-xs tracking-wider">
                      ARCHIVE
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
