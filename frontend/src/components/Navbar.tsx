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
    <nav className="sticky top-0 z-50 bg-brand-black border-b-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-red group-hover:animate-comic-pop">
            <Image src="/logo.jpg" alt="911Foodies" width={40} height={40} className="object-cover" />
          </div>
          <span className="font-display text-2xl text-brand-red tracking-wider hidden sm:block">
            911FOODIES
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/menu" className="font-display text-white text-lg tracking-wide hover:text-brand-red transition-colors">
            MENU
          </Link>
          <Link href="/book" className="font-display text-white text-lg tracking-wide hover:text-brand-red transition-colors">
            BOOK A TABLE
          </Link>
          <Link href="/about" className="font-display text-white text-lg tracking-wide hover:text-brand-red transition-colors">
            ABOUT
          </Link>
          <a href="tel:0561306420" className="flex items-center gap-1 font-display text-brand-yellow text-lg">
            <Phone size={16} />
            0561.306.420
          </a>
        </div>

        {/* Cart + Mobile Menu */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative p-2 bg-brand-red text-white border-2 border-brand-black rounded shadow-comic hover:shadow-comic-hover transition-all hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-brand-yellow text-brand-black font-display text-sm flex items-center justify-center rounded-full border-2 border-brand-black animate-comic-pop">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-white hover:text-brand-red transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-brand-black-soft border-t-2 border-brand-red animate-ink-drop">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/menu"
              onClick={() => setMobileOpen(false)}
              className="block font-display text-white text-xl tracking-wide hover:text-brand-red py-2 border-b border-gray-800"
            >
              MENU
            </Link>
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="block font-display text-white text-xl tracking-wide hover:text-brand-red py-2 border-b border-gray-800"
            >
              BOOK A TABLE
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block font-display text-white text-xl tracking-wide hover:text-brand-red py-2 border-b border-gray-800"
            >
              ABOUT
            </Link>
            <a href="tel:0561306420" className="flex items-center gap-2 font-display text-brand-yellow text-xl py-2">
              <Phone size={18} />
              0561.306.420
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
