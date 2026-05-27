'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Clock, MapPin, Star, Utensils, Truck, ChefHat, ArrowDown } from 'lucide-react';
import MenuItemCard from '@/components/MenuItemCard';
import { featuredItems, menuCategories } from '@/lib/menu-data';

export default function HomePage() {
  return (
    <div>
      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-[90vh] bg-brand-black overflow-hidden flex items-center">
        {/* Background effects */}
        <div className="absolute inset-0 halftone-bg-dense opacity-30" />
        <div className="absolute inset-0 speed-lines" />

        {/* Red accent lines */}
        <div className="absolute top-0 left-0 w-full h-2 bg-brand-red" />
        <div className="absolute bottom-0 left-0 w-full h-2 bg-brand-red" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block mb-6">
              <span className="comic-stamp text-sm animate-stamp">Aïn Beïda&apos;s #1</span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-brand-red leading-none tracking-wider mb-4 text-stroke">
              HUNGRY?
              <br />
              <span className="text-white">WE GOT YOU!</span>
            </h1>

            <p className="font-headline text-xl sm:text-2xl text-brand-yellow mb-8 max-w-lg mx-auto lg:mx-0">
              &quot;When Hunger Calls — We Answer&quot;
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 font-display text-xl px-8 py-4 bg-brand-red text-white border-3 border-brand-black rounded shadow-comic-lg hover:shadow-comic-hover hover:-translate-y-1 transition-all active:translate-y-0 active:shadow-comic tracking-wider"
              >
                ORDER NOW
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 font-display text-xl px-8 py-4 bg-white text-brand-black border-3 border-brand-black rounded shadow-comic-lg hover:shadow-comic-hover hover:-translate-y-1 transition-all active:translate-y-0 active:shadow-comic tracking-wider"
              >
                BOOK A TABLE
              </Link>
            </div>

            {/* Delivery badge */}
            <div className="mt-8 inline-flex items-center gap-2 bg-brand-yellow/10 border-2 border-brand-yellow rounded-full px-4 py-2">
              <Clock size={18} className="text-brand-yellow" />
              <span className="font-display text-brand-yellow tracking-wide">45 MIN DELIVERY</span>
            </div>
          </div>

          {/* Logo / Visual */}
          <div className="flex-shrink-0">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-brand-red shadow-comic-lg animate-float-bob">
              <Image
                src="/logo.jpg"
                alt="911Foodies Logo"
                width={320}
                height={320}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown size={28} className="text-brand-red" />
        </div>
      </section>

      {/* ─── LIVE STATUS BANNER ─── */}
      <div className="bg-brand-red py-3 border-y-4 border-brand-black">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span className="font-display text-white text-lg tracking-wide">WE ARE OPEN</span>
          </div>
          <div className="w-1 h-6 bg-white/30" />
          <span className="font-body text-white/90">Delivery & Dine-In Available</span>
          <div className="w-1 h-6 bg-white/30 hidden sm:block" />
          <span className="font-display text-brand-yellow hidden sm:block">FREE DELIVERY ON ORDERS OVER 1500 DZD!</span>
        </div>
      </div>

      {/* ─── CATEGORIES STRIP ─── */}
      <section className="py-12 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-4xl sm:text-5xl text-brand-black text-center mb-8 tracking-wide">
            OUR <span className="text-brand-red">MENU</span>
          </h2>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {menuCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/menu?category=${cat.id}`}
                className="flex-shrink-0 snap-start group"
              >
                <div className="w-36 h-36 bg-white border-3 border-brand-black rounded shadow-comic group-hover:shadow-comic-red group-hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-2 p-3">
                  <Utensils size={28} className="text-brand-red group-hover:animate-comic-pop" />
                  <span className="font-display text-sm text-center leading-tight tracking-wide">
                    {cat.name.toUpperCase()}
                  </span>
                  <span className="font-arabic text-xs text-gray-500" dir="rtl">
                    {cat.nameAr}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED ITEMS ─── */}
      <section className="py-16 bg-white halftone-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3">
              <span className="pow-badge text-2xl px-8 py-4">WOW!</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-brand-black tracking-wide">
              TODAY&apos;S <span className="text-brand-red">SPECIALS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems.slice(0, 6).map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-display text-xl px-8 py-4 bg-brand-black text-white border-3 border-brand-black rounded shadow-comic-lg hover:bg-brand-red hover:-translate-y-1 transition-all tracking-wider"
            >
              VIEW FULL MENU
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-16 bg-surface-page">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-4xl sm:text-5xl text-brand-black text-center mb-12 tracking-wide">
            HOW IT <span className="text-brand-red">WORKS</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Utensils, title: 'CHOOSE', titleAr: 'اختر', desc: 'Browse our comic-style menu and pick your favorites' },
              { icon: ChefHat, title: 'WE COOK', titleAr: 'نطبخ', desc: 'Our chefs prepare your meal with fresh ingredients' },
              { icon: Truck, title: 'DELIVER', titleAr: 'نوصل', desc: 'Hot food delivered to your door in 45 minutes' },
            ].map((step, i) => (
              <div key={i} className="relative bg-white border-3 border-brand-black rounded shadow-comic-lg p-8 text-center group hover:-translate-y-1 transition-all">
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-brand-red text-white font-display text-xl flex items-center justify-center border-3 border-brand-black rounded-full shadow-comic">
                  {i + 1}
                </div>
                <step.icon size={48} className="mx-auto mb-4 text-brand-red group-hover:animate-comic-pop" />
                <h3 className="font-display text-2xl text-brand-black mb-1 tracking-wide">{step.title}</h3>
                <p className="font-arabic text-sm text-gray-500 mb-3" dir="rtl">{step.titleAr}</p>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="bg-brand-black py-10 border-y-4 border-brand-red">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '1000+', label: 'ORDERS SERVED' },
              { value: '4.9', label: 'RATING', icon: Star },
              { value: '45 MIN', label: 'AVG DELIVERY' },
              { value: '100%', label: 'HALAL' },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="font-display text-3xl sm:text-4xl text-brand-red">{stat.value}</div>
                <div className="font-display text-sm text-white tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT SECTION ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl text-brand-black mb-6 tracking-wide">
                OUR <span className="text-brand-red">STORY</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-700">
                <p>
                  At 911 Foodies, we believe that every dining experience is a unique journey.
                  Our mission goes beyond just serving food; we aim to present an exceptional
                  variety of dishes that reflect our passion for the culinary arts.
                </p>
                <p>
                  We value your feedback and encourage you to connect with us on Instagram
                  for any inquiries or suggestions. Every interaction with you helps us enhance
                  your experience.
                </p>
                <p className="font-arabic" dir="rtl">
                  في 911 فودي، نؤمن بأن كل تجربة طعام هي رحلة فريدة. مهمتنا تتجاوز مجرد تقديم الطعام.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-brand-red shadow-comic-lg">
                <Image src="/logo.jpg" alt="911Foodies" width={288} height={288} className="object-cover w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT SECTION ─── */}
      <section className="py-16 bg-surface-page halftone-bg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl sm:text-5xl text-brand-black mb-8 tracking-wide">
            FIND <span className="text-brand-red">US</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white border-3 border-brand-black rounded shadow-comic p-6">
              <MapPin size={32} className="mx-auto mb-3 text-brand-red" />
              <h3 className="font-display text-lg mb-1">LOCATION</h3>
              <p className="text-gray-600">Aïn Beïda</p>
              <p className="text-gray-600">Oum El Bouaghi, Algeria</p>
            </div>
            <div className="bg-white border-3 border-brand-black rounded shadow-comic p-6">
              <Clock size={32} className="mx-auto mb-3 text-brand-red" />
              <h3 className="font-display text-lg mb-1">HOURS</h3>
              <p className="text-gray-600">Every Day</p>
              <p className="text-gray-600">09:00 - 23:00</p>
            </div>
            <div className="bg-white border-3 border-brand-black rounded shadow-comic p-6">
              <a href="tel:0561306420" className="block">
                <svg viewBox="0 0 24 24" width={32} height={32} className="mx-auto mb-3 text-brand-red" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <h3 className="font-display text-lg mb-1">CALL US</h3>
                <p className="text-brand-red font-display text-xl">0561.306.420</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
