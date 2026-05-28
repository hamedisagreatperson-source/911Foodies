'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Clock, MapPin, Star, Utensils, Truck, ChefHat, ArrowDown, Flame, Zap, Heart } from 'lucide-react';
import MenuItemCard from '@/components/MenuItemCard';
import { featuredItems, menuCategories } from '@/lib/menu-data';

const categoryIcons = ['🍕', '🍕', '🍕', '🌮', '🌯', '🌯', '🍔', '🍔', '🍝', '🥗', '🍟', '🍟', '🍟'];

export default function HomePage() {
  return (
    <div>
      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-[92vh] bg-brand-black overflow-hidden flex items-center">
        {/* Animated background */}
        <div className="absolute inset-0 animated-dots-bg" />
        <div className="absolute inset-0 speed-lines" />
        <div className="absolute inset-0 overlay-starburst opacity-50" />

        {/* Colorful accent strips */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-red via-brand-orange to-brand-yellow" />
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-yellow via-brand-orange to-brand-red" />

        {/* Floating decorative elements */}
        <div className="absolute top-20 right-10 w-16 h-16 opacity-20 animate-float-bob" style={{ animationDelay: '0.5s' }}>
          <span className="text-5xl">🍕</span>
        </div>
        <div className="absolute bottom-32 left-10 w-16 h-16 opacity-20 animate-float-bob" style={{ animationDelay: '1.5s' }}>
          <span className="text-5xl">🍔</span>
        </div>
        <div className="absolute top-40 left-1/4 w-16 h-16 opacity-15 animate-float-bob" style={{ animationDelay: '2s' }}>
          <span className="text-4xl">🌮</span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block mb-6">
              <span className="comic-stamp text-sm animate-stamp">Aïn Beïda&apos;s #1</span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-none tracking-wider mb-4">
              <span className="text-gradient-fire text-stroke">HUNGRY?</span>
              <br />
              <span className="text-white animate-text-glow">WE GOT YOU!</span>
            </h1>

            <p className="font-headline text-xl sm:text-2xl text-brand-yellow mb-8 max-w-lg mx-auto lg:mx-0 animate-neon">
              &quot;When Hunger Calls — We Answer&quot;
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/menu" className="btn-comic btn-comic-red text-xl px-8 py-4 tracking-wider">
                <Flame size={22} /> ORDER NOW
              </Link>
              <Link href="/book" className="btn-comic btn-comic-yellow text-xl px-8 py-4 tracking-wider">
                <Utensils size={22} /> BOOK A TABLE
              </Link>
            </div>

            {/* Delivery badge */}
            <div className="mt-8 inline-flex items-center gap-2 bg-gradient-to-r from-brand-yellow/20 to-brand-orange/20 border-2 border-brand-yellow rounded-full px-5 py-2.5">
              <Zap size={18} className="text-brand-yellow animate-sparkle" />
              <span className="font-display text-brand-yellow tracking-wide text-lg">45 MIN DELIVERY</span>
            </div>
          </div>

          {/* Logo / Visual */}
          <div className="flex-shrink-0 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-red via-brand-orange to-brand-yellow rounded-full opacity-30 blur-2xl animate-pulse" />
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-brand-red shadow-comic-xl animate-float-bob animate-pulse-glow">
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
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-display text-brand-orange text-sm tracking-widest animate-bounce">SCROLL</span>
          <ArrowDown size={24} className="text-brand-red animate-bounce" />
        </div>
      </section>

      {/* ─── LIVE STATUS BANNER ─── */}
      <div className="bg-gradient-to-r from-brand-red via-brand-orange to-brand-red py-3 border-y-4 border-brand-black relative overflow-hidden">
        <div className="absolute inset-0 comic-dots-overlay opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 flex items-center justify-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-brand-green rounded-full animate-pulse shadow-[0_0_10px_rgba(0,200,83,0.6)]" />
            <span className="font-display text-white text-lg tracking-wide">WE ARE OPEN</span>
          </div>
          <div className="w-1 h-6 bg-white/30 rounded" />
          <span className="font-body font-bold text-white/95">Delivery & Dine-In Available</span>
          <div className="w-1 h-6 bg-white/30 rounded hidden sm:block" />
          <span className="font-display text-brand-yellow-bright hidden sm:block animate-neon">
            <Zap size={16} className="inline" /> FREE DELIVERY OVER 1500 DZD!
          </span>
        </div>
      </div>

      {/* ─── CATEGORIES STRIP ─── */}
      <section className="py-14 bg-surface-page stripe-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl sm:text-5xl text-brand-black tracking-wide">
              EXPLORE OUR <span className="text-gradient-fire">MENU</span>
            </h2>
            <p className="font-arabic text-lg text-gray-500 mt-2" dir="rtl">اكتشف قائمة الطعام</p>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {menuCategories.map((cat, i) => (
              <Link key={cat.id} href={`/menu?category=${cat.id}`} className="flex-shrink-0 snap-start group">
                <div className="w-40 h-40 bg-white border-3 border-brand-black rounded-lg card-float flex flex-col items-center justify-center gap-2 p-3 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-fire" />
                  <span className="text-3xl group-hover:animate-wiggle">{categoryIcons[i]}</span>
                  <span className="font-display text-sm text-center leading-tight tracking-wide group-hover:text-brand-red transition-colors">
                    {cat.name.toUpperCase()}
                  </span>
                  <span className="font-arabic text-xs text-gray-400" dir="rtl">{cat.nameAr}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED ITEMS ─── */}
      <section className="py-16 bg-white halftone-colorful relative overflow-hidden">
        <div className="absolute inset-0 overlay-comic-grid opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3">
              <span className="pow-badge text-2xl px-8 py-5">WOW!</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-brand-black tracking-wide">
              TODAY&apos;S <span className="text-gradient-fire">SPECIALS</span>
            </h2>
            <p className="font-body font-bold text-gray-500 mt-2 text-lg">Hand-picked favorites, fresh from the kitchen</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems.slice(0, 6).map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/menu" className="btn-comic btn-comic-black text-xl px-10 py-4 tracking-wider">
              VIEW FULL MENU <ArrowDown size={20} className="rotate-[-90deg]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-16 bg-surface-page relative">
        <div className="absolute inset-0 stripe-bg" />
        <div className="relative max-w-7xl mx-auto px-4">
          <h2 className="font-display text-4xl sm:text-5xl text-brand-black text-center mb-12 tracking-wide">
            HOW IT <span className="text-gradient-fire">WORKS</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Utensils, title: 'CHOOSE', titleAr: 'اختر', desc: 'Browse our comic-style menu and pick your favorites', color: 'from-brand-red to-brand-orange', num: '01' },
              { icon: ChefHat, title: 'WE COOK', titleAr: 'نطبخ', desc: 'Our chefs prepare your meal with fresh ingredients', color: 'from-brand-orange to-brand-yellow', num: '02' },
              { icon: Truck, title: 'DELIVER', titleAr: 'نوصل', desc: 'Hot food delivered to your door in 45 minutes', color: 'from-brand-yellow to-brand-green', num: '03' },
            ].map((step, i) => (
              <div key={i} className="relative comic-card p-8 text-center group">
                <div className={`absolute -top-5 -left-3 w-12 h-12 bg-gradient-to-br ${step.color} text-white font-display text-xl flex items-center justify-center border-3 border-brand-black rounded-full shadow-comic`}>
                  {step.num}
                </div>
                <step.icon size={52} className="mx-auto mb-4 text-brand-red group-hover:text-brand-orange group-hover:animate-wiggle transition-colors" />
                <h3 className="font-display text-2xl text-brand-black mb-1 tracking-wide">{step.title}</h3>
                <p className="font-arabic text-sm text-gray-400 mb-3" dir="rtl">{step.titleAr}</p>
                <p className="text-gray-600 font-body font-bold">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="bg-brand-black py-12 border-y-4 border-brand-red relative overflow-hidden">
        <div className="absolute inset-0 animated-dots-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '1000+', label: 'ORDERS SERVED', color: 'text-brand-red' },
              { value: '4.9', label: 'RATING', color: 'text-brand-yellow' },
              { value: '45 MIN', label: 'AVG DELIVERY', color: 'text-brand-orange' },
              { value: '100%', label: 'HALAL', color: 'text-brand-green' },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className={`font-display text-4xl sm:text-5xl ${stat.color}`}>{stat.value}</div>
                <div className="font-display text-sm text-white/80 tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT SECTION ─── */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 halftone-colorful opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl text-brand-black mb-6 tracking-wide">
                OUR <span className="text-gradient-fire">STORY</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-700 font-body font-bold">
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
              <div className="mt-6 flex gap-3">
                <Link href="/about" className="btn-comic btn-comic-red px-6 py-3 text-lg tracking-wider">
                  <Heart size={18} /> OUR STORY
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-3 bg-gradient-to-r from-brand-red/20 via-brand-orange/20 to-brand-yellow/20 rounded-full blur-xl" />
                <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-brand-red shadow-comic-xl">
                  <Image src="/logo.jpg" alt="911Foodies" width={288} height={288} className="object-cover w-full h-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT SECTION ─── */}
      <section className="py-16 bg-surface-page halftone-colorful">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl sm:text-5xl text-brand-black mb-10 tracking-wide">
            FIND <span className="text-gradient-fire">US</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: MapPin, title: 'LOCATION', lines: ['Aïn Beïda', 'Oum El Bouaghi, Algeria'], color: 'stat-card-red' },
              { icon: Clock, title: 'HOURS', lines: ['Every Day', '09:00 - 23:00'], color: 'stat-card-orange' },
              { icon: Star, title: 'CALL US', lines: ['0561.306.420'], color: 'stat-card-yellow', link: 'tel:0561306420' },
            ].map((card, i) => (
              <div key={i} className={`stat-card ${card.color} text-center`}>
                <card.icon size={32} className="mx-auto mb-3 text-brand-red" />
                <h3 className="font-display text-lg mb-2 tracking-wide">{card.title}</h3>
                {card.lines.map((line, j) => (
                  card.link
                    ? <a key={j} href={card.link} className="block font-display text-xl text-brand-red">{line}</a>
                    : <p key={j} className="text-gray-600 font-body font-bold">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
