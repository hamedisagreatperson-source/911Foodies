'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';
import { useCartStore } from '@/store/cart';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCartStore(s => s.items);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-brand-black border-b-[3px] border-brand-red shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-red group-hover:border-brand-yellow transition-colors group-hover:shadow-glow-red">
            <Image src="/logo.jpg" alt="911Foodies" width={40} height={40} className="object-cover" />
          </div>
          <span className="font-display text-2xl text-brand-red tracking-wider hidden sm:block group-hover:text-brand-orange transition-colors">
            911FOODIES
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { href: '/menu', label: 'MENU' },
            { href: '/book', label: 'BOOK A TABLE' },
            { href: '/about', label: 'ABOUT' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-white text-lg tracking-wide px-4 py-2 rounded-md hover:bg-brand-red/20 hover:text-brand-yellow transition-all"
            >
              {link.label}
            </Link>
          ))}
          <a href="tel:0561306420" className="flex items-center gap-1.5 font-display text-brand-yellow text-lg ml-2 hover:text-brand-orange transition-colors">
            <Phone size={16} />
            0561.306.420
          </a>
        </div>

        {/* Cart + Mobile Menu */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative btn-comic btn-comic-red p-2"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-brand-yellow text-brand-black font-display text-sm flex items-center justify-center rounded-full border-2 border-brand-black animate-bounce-in">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-white hover:text-brand-yellow transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-brand-black-soft border-t-2 border-brand-red animate-ink-drop">
          <div className="px-4 py-4 space-y-1">
            {[
              { href: '/menu', label: 'MENU', icon: '🍽️' },
              { href: '/book', label: 'BOOK A TABLE', icon: '📋' },
              { href: '/about', label: 'ABOUT', icon: '💬' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 font-display text-white text-xl tracking-wide py-3 px-3 rounded-lg hover:bg-brand-red/20 hover:text-brand-yellow transition-all border-b border-gray-800"
              >
                <span>{link.icon}</span> {link.label}
              </Link>
            ))}
            <a href="tel:0561306420" className="flex items-center gap-3 font-display text-brand-yellow text-xl py-3 px-3">
              <Phone size={20} /> 0561.306.420
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
