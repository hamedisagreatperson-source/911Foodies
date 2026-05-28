import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white relative overflow-hidden">
      <div className="absolute inset-0 animated-dots-bg opacity-20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red via-brand-orange to-brand-yellow" />

      <div className="relative max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-red">
                <Image src="/logo.jpg" alt="911Foodies" width={48} height={48} className="object-cover" />
              </div>
              <div>
                <h3 className="font-display text-xl text-brand-red tracking-wider">911FOODIES</h3>
                <p className="text-xs text-brand-orange font-display tracking-widest">RESTAURANT & DELIVERY</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm font-body font-bold">When Hunger Calls — We Answer.</p>
            <p className="text-gray-500 text-sm font-arabic mt-2" dir="rtl">عندما يتصل الجوع — نحن نجيب</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-brand-yellow tracking-wide mb-4">QUICK LINKS</h4>
            <div className="space-y-2">
              {[
                { href: '/menu', label: 'Menu' },
                { href: '/book', label: 'Book a Table' },
                { href: '/about', label: 'About Us' },
                { href: '/cart', label: 'Cart' },
                { href: '/login', label: 'Staff Login' },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  className="block text-gray-400 hover:text-brand-red transition-colors text-sm font-body font-bold">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-brand-yellow tracking-wide mb-4">CONTACT</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2 text-gray-400">
                <MapPin size={16} className="text-brand-red flex-shrink-0 mt-0.5" />
                <span className="font-body font-bold">Aïn Beïda, Oum El Bouaghi, Algeria</span>
              </div>
              <a href="tel:0561306420" className="flex items-center gap-2 text-gray-400 hover:text-brand-yellow transition-colors">
                <Phone size={16} className="text-brand-red" />
                <span className="font-body font-bold">0561.306.420</span>
              </a>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={16} className="text-brand-red" />
                <span className="font-body font-bold">Every Day 09:00 - 23:00</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-lg text-brand-yellow tracking-wide mb-4">FOLLOW US</h4>
            <a href="https://www.instagram.com/911.foodies" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-pink to-brand-purple text-white px-4 py-2 rounded-lg border-2 border-brand-black shadow-comic-sm hover:shadow-comic transition-all hover:-translate-y-1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              <span className="font-display text-sm tracking-wide">@911.FOODIES</span>
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm font-body font-bold">
            &copy; {new Date().getFullYear()} 911 Foodies. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs font-body">Made with ❤️ in Aïn Beïda, Algeria</p>
        </div>
      </div>
    </footer>
  );
}
