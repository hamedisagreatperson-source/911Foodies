'use client';

import { ShoppingBag, DollarSign, Users, Truck, TrendingUp, Clock, Star, Flame } from 'lucide-react';

const stats = [
  { label: 'Total Orders', value: '1,247', change: '+12%', icon: ShoppingBag, color: 'stat-card-red', iconColor: 'text-brand-red' },
  { label: 'Revenue', value: '892,500 DZD', change: '+8%', icon: DollarSign, color: 'stat-card-orange', iconColor: 'text-brand-orange' },
  { label: 'Customers', value: '534', change: '+24%', icon: Users, color: 'stat-card-green', iconColor: 'text-brand-green' },
  { label: 'Deliveries', value: '89', change: 'Active', icon: Truck, color: 'stat-card-blue', iconColor: 'text-brand-blue-bright' },
];

const recentOrders = [
  { id: '911-20240101-0042', customer: 'Ahmed B.', items: 'American Burger x2, Fries', total: 1950, status: 'PREPARING', time: '5 min ago' },
  { id: '911-20240101-0041', customer: 'Sara M.', items: 'Pepperoni Pizza, Cesar Salad', total: 1400, status: 'READY', time: '12 min ago' },
  { id: '911-20240101-0040', customer: 'Youssef K.', items: 'Mixed Tacos x3', total: 2100, status: 'DELIVERED', time: '28 min ago' },
  { id: '911-20240101-0039', customer: 'Fatima Z.', items: 'Chicken Alfredo, Poutine 911', total: 1400, status: 'ON_THE_WAY', time: '35 min ago' },
  { id: '911-20240101-0038', customer: 'Omar H.', items: '911 Volcano Burger', total: 900, status: 'DELIVERED', time: '1h ago' },
];

const statusColors: Record<string, string> = {
  PENDING: 'bg-gray-200 text-gray-700',
  CONFIRMED: 'bg-brand-blue-bright/20 text-brand-blue-bright',
  PREPARING: 'bg-brand-orange/20 text-brand-orange',
  READY: 'bg-brand-yellow/20 text-brand-yellow',
  ON_THE_WAY: 'bg-brand-purple/20 text-brand-purple',
  DELIVERED: 'bg-brand-green/20 text-brand-green',
  CANCELLED: 'bg-brand-red/20 text-brand-red',
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl md:text-4xl text-brand-black tracking-wide">
            DASHBOARD
          </h1>
          <p className="font-body font-bold text-gray-500 mt-1">Welcome back, Admin</p>
        </div>
        <div className="comic-stamp text-xs animate-stamp">LIVE</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`stat-card ${stat.color}`}>
            <div className="flex items-start justify-between mb-3">
              <stat.icon size={28} className={stat.iconColor} />
              <span className="font-display text-xs bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-full border border-brand-green/30">
                {stat.change}
              </span>
            </div>
            <p className="font-display text-2xl text-brand-black">{stat.value}</p>
            <p className="font-body font-bold text-gray-500 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Add Meal', icon: Flame, href: '/admin/meals', color: 'from-brand-red to-brand-orange' },
          { label: 'New Offer', icon: Star, href: '/admin/offers', color: 'from-brand-pink to-brand-purple' },
          { label: 'Add Category', icon: TrendingUp, href: '/admin/categories', color: 'from-brand-orange to-brand-yellow' },
          { label: 'View Orders', icon: ShoppingBag, href: '/admin/orders', color: 'from-brand-blue to-brand-blue-bright' },
        ].map((action, i) => (
          <a
            key={i}
            href={action.href}
            className={`bg-gradient-to-br ${action.color} text-white p-4 rounded-xl border-3 border-brand-black shadow-comic card-float text-center`}
          >
            <action.icon size={28} className="mx-auto mb-2" />
            <span className="font-display text-sm tracking-wide">{action.label.toUpperCase()}</span>
          </a>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="comic-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl tracking-wide">RECENT ORDERS</h2>
          <a href="/admin/orders" className="font-display text-sm text-brand-red hover:text-brand-orange transition-colors tracking-wide">
            VIEW ALL &rarr;
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-brand-black">
                <th className="text-left py-3 font-display text-sm tracking-wide text-gray-500">ORDER</th>
                <th className="text-left py-3 font-display text-sm tracking-wide text-gray-500">CUSTOMER</th>
                <th className="text-left py-3 font-display text-sm tracking-wide text-gray-500 hidden md:table-cell">ITEMS</th>
                <th className="text-right py-3 font-display text-sm tracking-wide text-gray-500">TOTAL</th>
                <th className="text-center py-3 font-display text-sm tracking-wide text-gray-500">STATUS</th>
                <th className="text-right py-3 font-display text-sm tracking-wide text-gray-500 hidden sm:table-cell">TIME</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 hover:bg-brand-yellow/5 transition-colors">
                  <td className="py-3 font-mono text-sm text-brand-red">{order.id}</td>
                  <td className="py-3 font-display text-sm">{order.customer}</td>
                  <td className="py-3 text-sm text-gray-600 hidden md:table-cell font-body font-bold">{order.items}</td>
                  <td className="py-3 text-right font-display text-sm">{order.total} DZD</td>
                  <td className="py-3 text-center">
                    <span className={`inline-block font-display text-xs px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 text-right text-xs text-gray-400 hidden sm:table-cell font-body font-bold">{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active Deliveries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="comic-card p-6">
          <h2 className="font-display text-xl tracking-wide mb-4 flex items-center gap-2">
            <Truck size={20} className="text-brand-purple" /> ACTIVE DELIVERIES
          </h2>
          <div className="space-y-3">
            {[
              { driver: 'Karim D.', order: '#0042', dest: 'Rue 20 Août', eta: '15 min', status: 'On the way' },
              { driver: 'Nassim R.', order: '#0039', dest: 'Cité 500 logements', eta: '8 min', status: 'On the way' },
            ].map((d, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-brand-purple/5 rounded-lg border border-brand-purple/20">
                <div className="w-8 h-8 bg-gradient-to-br from-brand-purple to-brand-pink rounded-full flex items-center justify-center text-white font-display text-sm border border-brand-black">
                  {d.driver.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display text-sm">{d.driver} <span className="text-gray-400">→ {d.order}</span></p>
                  <p className="text-xs text-gray-500 font-body font-bold truncate">{d.dest}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xs text-brand-purple">{d.eta}</p>
                  <p className="text-xs text-gray-400">{d.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="comic-card p-6">
          <h2 className="font-display text-xl tracking-wide mb-4 flex items-center gap-2">
            <Clock size={20} className="text-brand-orange" /> TOP ITEMS TODAY
          </h2>
          <div className="space-y-3">
            {[
              { name: 'American Burger', orders: 24, revenue: '21,600 DZD' },
              { name: 'Pepperoni Pizza', orders: 18, revenue: '14,400 DZD' },
              { name: 'Mixed Tacos', orders: 15, revenue: '10,500 DZD' },
              { name: '911 Pasta', orders: 12, revenue: '14,400 DZD' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-brand-orange/5 rounded-lg border border-brand-orange/20">
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg text-brand-orange">#{i + 1}</span>
                  <span className="font-display text-sm">{item.name}</span>
                </div>
                <div className="text-right">
                  <p className="font-display text-sm text-brand-red">{item.revenue}</p>
                  <p className="text-xs text-gray-400">{item.orders} orders</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
