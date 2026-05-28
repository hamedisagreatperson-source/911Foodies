'use client';

import { useState } from 'react';
import { Truck, MapPin, Package, Phone, CheckCircle, Navigation, Clock } from 'lucide-react';

interface ActiveDelivery {
  id: string;
  orderId: string;
  customer: string;
  phone: string;
  address: string;
  items: string;
  total: number;
  status: 'CLAIMED' | 'PICKED_UP' | 'ON_THE_WAY';
  claimedAt: string;
}

const sampleActive: ActiveDelivery[] = [
  {
    id: '1', orderId: '911-0042', customer: 'Ahmed B.', phone: '055-123-4567',
    address: 'Rue 20 Août, Aïn Beïda', items: 'American Burger x2, Heaven Fries',
    total: 1950, status: 'ON_THE_WAY', claimedAt: '10 min ago',
  },
];

const statusSteps = ['CLAIMED', 'PICKED_UP', 'ON_THE_WAY', 'DELIVERED'];

export default function ActiveDeliveriesPage() {
  const [deliveries, setDeliveries] = useState(sampleActive);

  const updateStatus = (id: string, newStatus: ActiveDelivery['status'] | 'DELIVERED') => {
    if (newStatus === 'DELIVERED') {
      setDeliveries(ds => ds.filter(d => d.id !== id));
      return;
    }
    setDeliveries(ds => ds.map(d => d.id === id ? { ...d, status: newStatus } : d));
  };

  const getNextStatus = (current: string): string | null => {
    const idx = statusSteps.indexOf(current);
    if (idx < statusSteps.length - 1) return statusSteps[idx + 1];
    return null;
  };

  const getNextLabel = (current: string): string => {
    const next = getNextStatus(current);
    switch (next) {
      case 'PICKED_UP': return 'MARK PICKED UP';
      case 'ON_THE_WAY': return 'START DELIVERY';
      case 'DELIVERED': return 'MARK DELIVERED';
      default: return 'DONE';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-brand-black tracking-wide">MY DELIVERIES</h1>
        <p className="font-body font-bold text-gray-500 mt-1">Track your active deliveries</p>
      </div>

      {deliveries.length === 0 ? (
        <div className="comic-card p-12 text-center">
          <Truck size={48} className="mx-auto mb-4 text-gray-200" />
          <h3 className="font-display text-xl text-gray-400">NO ACTIVE DELIVERIES</h3>
          <p className="font-body font-bold text-gray-300 mt-1">Claim orders from the available tab</p>
        </div>
      ) : (
        deliveries.map(d => (
          <div key={d.id} className="comic-card p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <span className="font-mono text-sm text-brand-red font-bold">{d.orderId}</span>
                <h3 className="font-display text-xl mt-1">{d.customer}</h3>
              </div>
              <span className="font-display text-lg text-brand-red">{d.total} DZD</span>
            </div>

            {/* Progress */}
            <div className="flex items-center mb-6">
              {statusSteps.map((step, i) => {
                const currentIdx = statusSteps.indexOf(d.status);
                const done = i <= currentIdx;
                return (
                  <div key={step} className="flex items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-xs border-2 transition-all ${
                      done ? 'bg-brand-green text-white border-brand-green' : 'bg-gray-100 text-gray-400 border-gray-200'
                    }`}>
                      {done ? '✓' : i + 1}
                    </div>
                    {i < statusSteps.length - 1 && (
                      <div className={`flex-1 h-1.5 mx-1 rounded ${i < currentIdx ? 'bg-brand-green' : 'bg-gray-200'}`} />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between mb-6 text-xs font-display text-gray-400 px-2">
              <span>Claimed</span><span>Picked Up</span><span>On The Way</span><span>Delivered</span>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Package size={18} className="text-brand-purple flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-display text-xs text-gray-500">ITEMS</span>
                  <p className="font-body font-bold text-sm">{d.items}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <MapPin size={18} className="text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-display text-xs text-gray-500">DELIVERY ADDRESS</span>
                  <p className="font-body font-bold text-sm">{d.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone size={18} className="text-brand-blue-bright flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-display text-xs text-gray-500">CUSTOMER PHONE</span>
                  <a href={`tel:${d.phone}`} className="font-display text-brand-blue-bright text-sm block">{d.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Clock size={18} className="text-brand-green flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-display text-xs text-gray-500">CLAIMED</span>
                  <p className="font-body font-bold text-sm">{d.claimedAt}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  const next = getNextStatus(d.status);
                  if (next) updateStatus(d.id, next as ActiveDelivery['status'] | 'DELIVERED');
                }}
                className={`flex-1 btn-comic py-3 text-lg tracking-wider ${
                  getNextStatus(d.status) === 'DELIVERED'
                    ? 'btn-comic-red'
                    : 'btn-comic-yellow'
                }`}
              >
                {getNextStatus(d.status) === 'DELIVERED' ? <CheckCircle size={20} /> : <Navigation size={20} />}
                {getNextLabel(d.status)}
              </button>
              <a href={`tel:${d.phone}`} className="btn-comic btn-comic-white px-4 py-3">
                <Phone size={20} />
              </a>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
