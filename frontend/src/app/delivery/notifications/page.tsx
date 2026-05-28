'use client';

import { useState } from 'react';
import { Bell, Package, Truck, CheckCircle, Circle, AlertTriangle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'NEW_ORDER' | 'CLAIMED' | 'ADMIN' | 'COMPLETED' | 'ALERT';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const sampleNotifications: Notification[] = [
  { id: '1', type: 'NEW_ORDER', title: 'New Order Available!', message: 'Order #911-0041 — Pepperoni Pizza, Cesar Salad — Cité 500 logements (2.3 km)', time: '3 min ago', read: false },
  { id: '2', type: 'CLAIMED', title: 'Order Claimed by Another', message: 'Yacine H. claimed order #911-0043 — Route de Constantine', time: '8 min ago', read: false },
  { id: '3', type: 'ADMIN', title: 'Admin Message', message: 'Please prioritize order #911-0042, customer is waiting.', time: '25 min ago', read: false },
  { id: '4', type: 'COMPLETED', title: 'Delivery Confirmed', message: 'Your delivery of order #911-0039 to Fatima Z. has been confirmed. Great job!', time: '45 min ago', read: true },
  { id: '5', type: 'NEW_ORDER', title: 'New Order Available!', message: 'Order #911-0044 — Mega Burrito, Loaded Fries — Hai El Badr (1.8 km)', time: '1h ago', read: true },
  { id: '6', type: 'ALERT', title: 'Peak Hours Starting', message: 'Peak delivery hours (12:00-14:00) starting. More orders expected.', time: '2h ago', read: true },
  { id: '7', type: 'COMPLETED', title: 'Delivery Confirmed', message: 'Your delivery of order #911-0035 has been confirmed.', time: '3h ago', read: true },
];

const typeConfig = {
  NEW_ORDER: { icon: Package, color: 'text-brand-yellow', bg: 'bg-brand-yellow/10' },
  CLAIMED: { icon: Truck, color: 'text-brand-orange', bg: 'bg-brand-orange/10' },
  ADMIN: { icon: Bell, color: 'text-brand-red', bg: 'bg-brand-red/10' },
  COMPLETED: { icon: CheckCircle, color: 'text-brand-green', bg: 'bg-brand-green/10' },
  ALERT: { icon: AlertTriangle, color: 'text-brand-purple', bg: 'bg-brand-purple/10' },
};

export default function DeliveryNotificationsPage() {
  const [notifications, setNotifications] = useState(sampleNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;
  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));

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
          <p className="font-body font-bold text-gray-500 mt-1">Order alerts and updates</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-comic btn-comic-white px-4 py-2 text-sm tracking-wider">
            <CheckCircle size={16} /> MARK ALL READ
          </button>
        )}
      </div>

      <div className="space-y-2">
        {notifications.map(n => {
          const cfg = typeConfig[n.type];
          return (
            <div key={n.id} onClick={() => markRead(n.id)}
              className={`comic-card p-4 flex items-start gap-4 cursor-pointer ${!n.read ? 'border-l-4 border-l-brand-red bg-brand-red/[0.02]' : ''}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bg} flex-shrink-0`}>
                <cfg.icon size={20} className={cfg.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {!n.read && <Circle size={8} className="fill-brand-red text-brand-red flex-shrink-0" />}
                  <h3 className={`font-display text-sm ${!n.read ? 'text-brand-black' : 'text-gray-500'}`}>{n.title}</h3>
                </div>
                <p className="text-sm text-gray-500 mt-0.5 font-body font-bold">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1 font-body">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
