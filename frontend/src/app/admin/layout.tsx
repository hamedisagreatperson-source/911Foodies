'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, UtensilsCrossed, Tag, ShoppingBag,
  Users, Truck, Bell, LogOut, Menu, ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard', color: 'text-brand-red' },
  { href: '/admin/categories', icon: UtensilsCrossed, label: 'Categories', color: 'text-brand-orange' },
  { href: '/admin/meals', icon: UtensilsCrossed, label: 'Meals', color: 'text-brand-yellow' },
  { href: '/admin/offers', icon: Tag, label: 'Offers', color: 'text-brand-pink' },
  { href: '/admin/orders', icon: ShoppingBag, label: 'Orders', color: 'text-brand-green' },
  { href: '/admin/accounts', icon: Users, label: 'Accounts', color: 'text-brand-blue-bright' },
  { href: '/admin/deliveries', icon: Truck, label: 'Deliveries', color: 'text-brand-purple' },
  { href: '/admin/notifications', icon: Bell, label: 'Notifications', color: 'text-brand-cyan' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-surface-page flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 panel-sidebar flex flex-col transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}>
        {/* Brand header */}
        <div className="p-5 border-b border-brand-red/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-red shadow-glow-red">
              <Image src="/logo.jpg" alt="911Foodies" width={40} height={40} className="object-cover" />
            </div>
            <div>
              <h1 className="font-display text-xl text-brand-red tracking-wider">911FOODIES</h1>
              <p className="text-xs text-brand-orange font-display tracking-widest">ADMIN PANEL</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`panel-nav-item flex items-center gap-3 font-display tracking-wide text-sm ${
                  isActive ? 'active text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <item.icon size={18} className={isActive ? 'text-white' : item.color} />
                {item.label.toUpperCase()}
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-brand-red/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-red to-brand-orange rounded-full flex items-center justify-center text-white font-display text-sm border-2 border-brand-black">
              {user?.firstName?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-display text-sm truncate">{user?.firstName || 'Admin'}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email || 'admin@911foodies.com'}</p>
            </div>
          </div>
          <Link
            href="/login"
            onClick={() => logout()}
            className="flex items-center gap-2 text-gray-500 hover:text-brand-red transition-colors font-display text-sm tracking-wide"
          >
            <LogOut size={16} /> LOGOUT
          </Link>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-white border-b-3 border-brand-black shadow-comic-sm px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
            <span className="font-display text-sm text-gray-500 tracking-wide">LIVE</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors notification-dot">
              <Bell size={20} className="text-gray-600" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
