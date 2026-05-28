'use client';

import { useState } from 'react';
import { Search, Truck, CheckCircle, XCircle, Clock, ChefHat } from 'lucide-react';

interface Order {
  id: string;
  customer: string;
  phone: string;
  items: string;
  total: number;
  status: string;
  type: 'DELIVERY' | 'DINE_IN' | 'TAKEAWAY';
  address?: string;
  time: string;
  driver?: string;
}

const sampleOrders: Order[] = [
  { id: '911-0042', customer: 'Ahmed B.', phone: '055-123-4567', items: 'American Burger x2, Heaven Fries', total: 1950, status: 'PREPARING', type: 'DELIVERY', address: 'Rue 20 Août, Aïn Beïda', time: '5 min ago' },
  { id: '911-0041', customer: 'Sara M.', phone: '066-234-5678', items: 'Pepperoni Pizza, Cesar Salad', total: 1400, status: 'READY', type: 'DELIVERY', address: 'Cité 500 logements', time: '12 min ago', driver: 'Karim D.' },
  { id: '911-0040', customer: 'Youssef K.', phone: '077-345-6789', items: 'Mixed Tacos x3, Sprite', total: 2100, status: 'ON_THE_WAY', type: 'DELIVERY', address: 'Centre-ville', time: '20 min ago', driver: 'Nassim R.' },
  { id: '911-0039', customer: 'Fatima Z.', phone: '055-456-7890', items: 'Chicken Alfredo, Poutine 911', total: 1400, status: 'DELIVERED', type: 'DELIVERY', time: '45 min ago', driver: 'Karim D.' },
  { id: '911-0038', customer: 'Omar H.', phone: '066-567-8901', items: '911 Volcano Burger, Coke', total: 1050, status: 'DELIVERED', type: 'TAKEAWAY', time: '1h ago' },
  { id: '911-0037', customer: 'Nadia L.', phone: '077-678-9012', items: 'Margherita Pizza x2', total: 1400, status: 'CANCELLED', type: 'DELIVERY', time: '2h ago' },
  { id: '911-0036', customer: 'Kamel S.', phone: '055-789-0123', items: 'Mega Burrito, Loaded Fries', total: 1200, status: 'CONFIRMED', type: 'DINE_IN', time: '3h ago' },
];

const statusConfig: Record<string, { color: string; icon: typeof Clock; bg: string }> = {
  PENDING: { color: 'text-gray-600', icon: Clock, bg: 'bg-gray-100' },
  CONFIRMED: { color: 'text-brand-blue-bright', icon: CheckCircle, bg: 'bg-brand-blue-bright/10' },
  PREPARING: { color: 'text-brand-orange', icon: ChefHat, bg: 'bg-brand-orange/10' },
  READY: { color: 'text-brand-yellow', icon: CheckCircle, bg: 'bg-brand-yellow/10' },
  ON_THE_WAY: { color: 'text-brand-purple', icon: Truck, bg: 'bg-brand-purple/10' },
  DELIVERED: { color: 'text-brand-green', icon: CheckCircle, bg: 'bg-brand-green/10' },
  CANCELLED: { color: 'text-brand-red', icon: XCircle, bg: 'bg-brand-red/10' },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState(sampleOrders);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = orders.filter(o => {
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search);
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const updateStatus = (orderId: string, newStatus: string) => {
    setOrders(os => os.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-brand-black tracking-wide">ORDERS</h1>
        <p className="font-body font-bold text-gray-500 mt-1">Track and manage all orders</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders..."
            className="w-full pl-10 pr-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
        </div>
        <div className="flex gap-1 flex-wrap">
          {['all', 'CONFIRMED', 'PREPARING', 'READY', 'ON_THE_WAY', 'DELIVERED'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-full font-display text-xs border-2 transition-all ${
                statusFilter === s ? 'bg-brand-black text-white border-brand-black' : 'bg-white text-gray-500 border-gray-200 hover:border-brand-black'
              }`}>
              {s === 'all' ? 'ALL' : s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Orders List */}
        <div className="flex-1 space-y-2">
          {filtered.map(order => {
            const config = statusConfig[order.status] || statusConfig.PENDING;
            return (
              <div key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`comic-card p-4 cursor-pointer transition-all ${selectedOrder?.id === order.id ? 'border-brand-red shadow-comic-xl' : ''}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-brand-red font-bold">{order.id}</span>
                      <span className={`font-display text-[11px] px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}>
                        {order.status.replace('_', ' ')}
                      </span>
                      <span className="font-display text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                        {order.type.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="font-display text-sm mt-1">{order.customer}</p>
                    <p className="text-sm text-gray-500 font-body font-bold">{order.items}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-lg text-brand-red">{order.total} DZD</p>
                    <p className="text-xs text-gray-400 font-body font-bold">{order.time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Detail */}
        {selectedOrder && (
          <div className="lg:w-96 comic-card p-6 lg:sticky lg:top-24 h-fit animate-slide-right">
            <h3 className="font-display text-xl mb-4 tracking-wide">ORDER DETAILS</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="font-display text-sm text-gray-500">ORDER ID</span>
                <span className="font-mono text-sm text-brand-red">{selectedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-display text-sm text-gray-500">CUSTOMER</span>
                <span className="font-display text-sm">{selectedOrder.customer}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-display text-sm text-gray-500">PHONE</span>
                <a href={`tel:${selectedOrder.phone}`} className="font-mono text-sm text-brand-blue-bright">{selectedOrder.phone}</a>
              </div>
              <div>
                <span className="font-display text-sm text-gray-500 block mb-1">ITEMS</span>
                <p className="text-sm font-body font-bold">{selectedOrder.items}</p>
              </div>
              {selectedOrder.address && (
                <div>
                  <span className="font-display text-sm text-gray-500 block mb-1">ADDRESS</span>
                  <p className="text-sm font-body font-bold">{selectedOrder.address}</p>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="font-display text-sm text-gray-500">TOTAL</span>
                <span className="font-display text-2xl text-brand-red">{selectedOrder.total} DZD</span>
              </div>
              {selectedOrder.driver && (
                <div className="flex justify-between">
                  <span className="font-display text-sm text-gray-500">DRIVER</span>
                  <span className="font-display text-sm text-brand-purple">{selectedOrder.driver}</span>
                </div>
              )}

              {/* Status Actions */}
              <div className="border-t-2 border-brand-black pt-4">
                <p className="font-display text-sm text-gray-500 mb-2">UPDATE STATUS</p>
                <div className="grid grid-cols-2 gap-2">
                  {['CONFIRMED', 'PREPARING', 'READY', 'ON_THE_WAY', 'DELIVERED', 'CANCELLED'].map(s => {
                    const cfg = statusConfig[s] || statusConfig.PENDING;
                    return (
                      <button key={s}
                        onClick={() => updateStatus(selectedOrder.id, s)}
                        className={`px-3 py-2 rounded-lg font-display text-xs border-2 transition-all ${
                          selectedOrder.status === s ? `${cfg.bg} ${cfg.color} border-current` : 'bg-white border-gray-200 text-gray-400 hover:border-gray-400'
                        }`}>
                        {s.replace('_', ' ')}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
