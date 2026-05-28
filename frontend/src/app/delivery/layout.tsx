'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, Truck, Bell, MessageSquare,
  Archive, LogOut, Menu, ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth';

const navItems = [
  { href: '/delivery', icon: LayoutDashboard, label: 'Dashboard', color: 'text-brand-blue-bright' },
  { href: '/delivery/available', icon: Package, label: 'Available Orders', color: 'text-brand-yellow' },
  { href: '/delivery/active', icon: Truck, label: 'My Deliveries', color: 'text-brand-green' },
  { href: '/delivery/history', icon: Archive, label: 'History', color: 'text-brand-purple' },
  { href: '/delivery/messages', icon: MessageSquare, label: 'Messages', color: 'text-brand-orange' },
  { href: '/delivery/notifications', icon: Bell, label: 'Notifications', color: 'text-brand-cyan' },
];

export default function DeliveryLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-surface-page flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 flex flex-col transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}
        style={{ background: 'linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)', borderRight: '3px solid #00B4D8' }}>
        {/* Brand header */}
        <div className="p-5 border-b border-brand-blue-bright/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-blue-bright shadow-glow-cyan">
              <Image src="/logo.jpg" alt="911Foodies" width={40} height={40} className="object-cover" />
            </div>
            <div>
              <h1 className="font-display text-xl text-brand-blue-bright tracking-wider">911FOODIES</h1>
              <p className="text-xs text-brand-cyan font-display tracking-widest">DELIVERY PANEL</p>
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
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-display tracking-wide text-sm transition-all ${
                  isActive ? 'bg-brand-blue-bright text-white shadow-glow-cyan border border-brand-blue-bright' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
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
        <div className="p-4 border-t border-brand-blue-bright/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-blue-bright to-brand-cyan rounded-full flex items-center justify-center text-white font-display text-sm border-2 border-brand-black">
              {user?.firstName?.charAt(0) || 'D'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-display text-sm truncate">{user?.firstName || 'Driver'}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email || 'driver@911foodies.com'}</p>
            </div>
          </div>
          <Link href="/login" onClick={() => logout()}
            className="flex items-center gap-2 text-gray-500 hover:text-brand-blue-bright transition-colors font-display text-sm tracking-wide">
            <LogOut size={16} /> LOGOUT
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="bg-white border-b-3 border-brand-black shadow-comic-sm px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-brand-green rounded-full animate-pulse" />
            <span className="font-display text-sm text-brand-green tracking-wide">ONLINE</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg notification-dot">
              <Bell size={20} className="text-gray-600" />
            </button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
