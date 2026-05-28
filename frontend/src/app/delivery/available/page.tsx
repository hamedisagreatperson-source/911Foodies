'use client';

import { useState } from 'react';
import { MapPin, Package, Hand, CheckCircle, User } from 'lucide-react';

interface AvailableOrder {
  id: string;
  orderId: string;
  customer: string;
  address: string;
  items: string;
  total: number;
  distance: string;
  postedAt: string;
  claimedBy: string[];
  myClaim: boolean;
}

const sampleOrders: AvailableOrder[] = [
  { id: '1', orderId: '911-0041', customer: 'Sara M.', address: 'Cité 500 logements, Aïn Beïda', items: 'Pepperoni Pizza, Cesar Salad', total: 1400, distance: '2.3 km', postedAt: '3 min ago', claimedBy: [], myClaim: false },
  { id: '2', orderId: '911-0043', customer: 'Mourad T.', address: 'Route de Constantine, Aïn Beïda', items: '911 Pasta, Garlic Bread x2', total: 1300, distance: '4.1 km', postedAt: '8 min ago', claimedBy: ['Yacine H.'], myClaim: false },
  { id: '3', orderId: '911-0044', customer: 'Nadia L.', address: 'Hai El Badr, Aïn Beïda', items: 'Mega Burrito, Loaded Fries, Coke', total: 1350, distance: '1.8 km', postedAt: '12 min ago', claimedBy: ['Nassim R.', 'Yacine H.'], myClaim: false },
];

export default function AvailableOrdersPage() {
  const [orders, setOrders] = useState(sampleOrders);

  const claimOrder = (id: string) => {
    setOrders(os => os.map(o => o.id === id ? {
      ...o, claimedBy: [...o.claimedBy, 'You'], myClaim: true
    } : o));
  };

  const unclaimOrder = (id: string) => {
    setOrders(os => os.map(o => o.id === id ? {
      ...o, claimedBy: o.claimedBy.filter(c => c !== 'You'), myClaim: false
    } : o));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-brand-black tracking-wide">AVAILABLE ORDERS</h1>
        <p className="font-body font-bold text-gray-500 mt-1">Claim orders you want to deliver</p>
      </div>

      {orders.length === 0 ? (
        <div className="comic-card p-12 text-center">
          <Package size={48} className="mx-auto mb-4 text-gray-200" />
          <h3 className="font-display text-xl text-gray-400">NO ORDERS AVAILABLE</h3>
          <p className="font-body font-bold text-gray-300 mt-1">New orders will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className={`comic-card p-5 transition-all ${order.myClaim ? 'border-brand-green shadow-[4px_4px_0px_#00C853]' : ''}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-sm text-brand-red font-bold">{order.orderId}</span>
                    <span className="font-display text-xs bg-brand-yellow/20 text-brand-orange px-2 py-0.5 rounded-full">
                      {order.distance}
                    </span>
                  </div>
                  <h3 className="font-display text-lg">{order.customer}</h3>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl text-brand-red">{order.total} DZD</p>
                  <p className="text-xs text-gray-400 font-body font-bold">{order.postedAt}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-brand-orange flex-shrink-0 mt-0.5" />
                  <span className="font-body font-bold text-gray-600">{order.address}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Package size={16} className="text-brand-purple flex-shrink-0 mt-0.5" />
                  <span className="font-body font-bold text-gray-600">{order.items}</span>
                </div>
              </div>

              {/* Claims info */}
              {order.claimedBy.length > 0 && (
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <span className="font-display text-xs text-gray-400">CLAIMED BY:</span>
                  {order.claimedBy.map((name, i) => (
                    <span key={i} className={`flex items-center gap-1 font-display text-xs px-2.5 py-1 rounded-full border ${
                      name === 'You'
                        ? 'bg-brand-green/20 text-brand-green border-brand-green/30'
                        : 'bg-brand-yellow/10 text-brand-orange border-brand-yellow/30'
                    }`}>
                      <User size={10} /> {name}
                    </span>
                  ))}
                </div>
              )}

              {/* Claim button */}
              {order.myClaim ? (
                <div className="flex gap-3">
                  <div className="flex-1 flex items-center justify-center gap-2 bg-brand-green/10 rounded-lg py-3 border-2 border-brand-green/30">
                    <CheckCircle size={20} className="text-brand-green" />
                    <span className="font-display text-brand-green tracking-wide">YOU CLAIMED THIS!</span>
                  </div>
                  <button onClick={() => unclaimOrder(order.id)} className="btn-comic btn-comic-white px-4 py-2 text-sm tracking-wider">
                    UNDO
                  </button>
                </div>
              ) : (
                <button onClick={() => claimOrder(order.id)}
                  className="w-full btn-comic btn-comic-yellow py-3 text-lg tracking-wider">
                  <Hand size={20} /> I&apos;LL DO IT!
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
