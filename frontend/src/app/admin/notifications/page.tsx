'use client';

import { useState } from 'react';
import { Bell, ShoppingBag, Truck, Users, MessageSquare, CheckCircle, Circle, Trash2 } from 'lucide-react';

interface Notification {
  id: string;
  type: 'ORDER' | 'DELIVERY' | 'SYSTEM' | 'DRIVER' | 'REVIEW';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const sampleNotifications: Notification[] = [
  { id: '1', type: 'ORDER', title: 'New Order #911-0042', message: 'Ahmed B. placed an order for 1,950 DZD — American Burger x2, Heaven Fries', time: '5 min ago', read: false },
  { id: '2', type: 'DELIVERY', title: 'Delivery Claimed', message: 'Karim D. claimed delivery for order #911-0042 to Rue 20 Août', time: '4 min ago', read: false },
  { id: '3', type: 'DRIVER', title: 'Driver Update', message: 'Nassim R. marked order #911-0040 as picked up from restaurant', time: '18 min ago', read: false },
  { id: '4', type: 'ORDER', title: 'New Order #911-0041', message: 'Sara M. placed an order for 1,400 DZD — Pepperoni Pizza, Cesar Salad', time: '12 min ago', read: true },
  { id: '5', type: 'DELIVERY', title: 'Delivery Completed', message: 'Karim D. successfully delivered order #911-0039 to Fatima Z.', time: '45 min ago', read: true },
  { id: '6', type: 'SYSTEM', title: 'Daily Summary', message: 'Yesterday: 42 orders, 38,500 DZD revenue, 4.8 avg rating', time: '6h ago', read: true },
  { id: '7', type: 'REVIEW', title: 'New Review', message: 'Omar H. left a 5-star review: "Best burgers in Aïn Beïda!"', time: '12h ago', read: true },
  { id: '8', type: 'DRIVER', title: 'Driver Offline', message: 'Yacine H. went offline. 2 drivers currently active.', time: '1d ago', read: true },
];

const typeConfig = {
  ORDER: { icon: ShoppingBag, color: 'text-brand-red', bg: 'bg-brand-red/10' },
  DELIVERY: { icon: Truck, color: 'text-brand-purple', bg: 'bg-brand-purple/10' },
  SYSTEM: { icon: Bell, color: 'text-brand-blue-bright', bg: 'bg-brand-blue-bright/10' },
  DRIVER: { icon: Users, color: 'text-brand-orange', bg: 'bg-brand-orange/10' },
  REVIEW: { icon: MessageSquare, color: 'text-brand-green', bg: 'bg-brand-green/10' },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(sampleNotifications);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter !== 'all') return n.type === filter;
    return true;
  });

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));
  const deleteNotification = (id: string) => setNotifications(ns => ns.filter(n => n.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-brand-black tracking-wide flex items-center gap-2">
            NOTIFICATIONS
            {unreadCount > 0 && (
              <span className="font-display text-sm bg-brand-red text-white px-2.5 py-0.5 rounded-full border-2 border-brand-black">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="font-body font-bold text-gray-500 mt-1">Stay updated on orders, deliveries, and activity</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-comic btn-comic-white px-4 py-2 text-sm tracking-wider">
            <CheckCircle size={16} /> MARK ALL READ
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: 'all', label: 'All' },
          { key: 'unread', label: `Unread (${unreadCount})` },
          { key: 'ORDER', label: 'Orders' },
          { key: 'DELIVERY', label: 'Deliveries' },
          { key: 'DRIVER', label: 'Drivers' },
          { key: 'SYSTEM', label: 'System' },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`px-3 py-2 rounded-full font-display text-xs border-2 transition-all ${
              filter === f.key ? 'bg-brand-black text-white border-brand-black' : 'bg-white text-gray-500 border-gray-200 hover:border-brand-black'
            }`}>
            {f.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Notifications list */}
      <div className="space-y-2">
        {filtered.map(n => {
          const cfg = typeConfig[n.type];
          return (
            <div key={n.id}
              onClick={() => markRead(n.id)}
              className={`comic-card p-4 flex items-start gap-4 cursor-pointer transition-all ${!n.read ? 'border-l-4 border-l-brand-red bg-brand-red/[0.02]' : ''}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bg} flex-shrink-0`}>
                <cfg.icon size={20} className={cfg.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {!n.read && <Circle size={8} className="fill-brand-red text-brand-red flex-shrink-0" />}
                  <h3 className={`font-display text-sm ${!n.read ? 'text-brand-black' : 'text-gray-600'}`}>{n.title}</h3>
                </div>
                <p className="text-sm text-gray-500 mt-0.5 font-body font-bold">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1 font-body">{n.time}</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); deleteNotification(n.id); }}
                className="p-1.5 hover:bg-brand-red/10 rounded opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                <Trash2 size={14} className="text-gray-300 hover:text-brand-red" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
