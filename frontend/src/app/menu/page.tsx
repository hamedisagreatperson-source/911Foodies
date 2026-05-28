'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Flame, Leaf, Sparkles, Star } from 'lucide-react';
import MenuItemCard from '@/components/MenuItemCard';
import { menuCategories, menuItems } from '@/lib/menu-data';
import { useCartStore } from '@/store/cart';

type SortOption = 'default' | 'price_asc' | 'price_desc' | 'popular' | 'rating';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('default');
  const [filters, setFilters] = useState<{ spicy: boolean; vegetarian: boolean; isNew: boolean; featured: boolean }>({
    spicy: false, vegetarian: false, isNew: false, featured: false,
  });

  const cartItems = useCartStore(s => s.items);
  const cartTotal = cartItems.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const filteredItems = useMemo(() => {
    let items = selectedCategory
      ? menuItems.filter(i => i.categoryId === selectedCategory)
      : menuItems;

    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        i => i.name.toLowerCase().includes(q)
          || i.nameAr?.includes(q)
          || i.description?.toLowerCase().includes(q)
      );
    }

    if (filters.spicy) items = items.filter(i => i.isSpicy);
    if (filters.vegetarian) items = items.filter(i => i.isVegetarian);
    if (filters.isNew) items = items.filter(i => i.isNew);
    if (filters.featured) items = items.filter(i => i.isFeatured);

    switch (sort) {
      case 'price_asc': items = [...items].sort((a, b) => a.price - b.price); break;
      case 'price_desc': items = [...items].sort((a, b) => b.price - a.price); break;
      case 'popular': items = [...items].sort((a, b) => b.ratingCount - a.ratingCount); break;
      case 'rating': items = [...items].sort((a, b) => b.rating - a.rating); break;
    }

    return items;
  }, [selectedCategory, search, sort, filters]);

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-surface-page">
      {/* Header */}
      <div className="bg-brand-black py-8 border-b-4 border-brand-red relative overflow-hidden">
        <div className="absolute inset-0 animated-dots-bg opacity-30" />
        <div className="absolute inset-0 overlay-starburst opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4">
          <h1 className="font-display text-4xl sm:text-6xl tracking-wider text-center mb-2">
            <span className="text-gradient-fire">OUR MENU</span>
          </h1>
          <p className="font-arabic text-lg text-gray-400 text-center" dir="rtl">قائمة الطعام</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Categories */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              {/* Search */}
              <div className="relative mb-6">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search menu..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border-3 border-brand-black rounded shadow-comic font-body focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>

              {/* Categories */}
              <div className="bg-white border-3 border-brand-black rounded shadow-comic p-4 mb-6">
                <h3 className="font-display text-lg mb-3 tracking-wide">CATEGORIES</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full text-left px-3 py-2 rounded font-body transition-colors ${
                      !selectedCategory ? 'bg-brand-red text-white font-bold' : 'hover:bg-gray-100'
                    }`}
                  >
                    All Items ({menuItems.length})
                  </button>
                  {menuCategories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded font-body transition-colors ${
                        selectedCategory === cat.id ? 'bg-brand-red text-white font-bold' : 'hover:bg-gray-100'
                      }`}
                    >
                      {cat.name} ({cat.items.length})
                    </button>
                  ))}
                </div>
              </div>

              {/* Filters */}
              <div className="bg-white border-3 border-brand-black rounded shadow-comic p-4 mb-6">
                <h3 className="font-display text-lg mb-3 tracking-wide flex items-center gap-2">
                  <SlidersHorizontal size={16} /> FILTERS
                </h3>
                <div className="space-y-2">
                  {[
                    { key: 'spicy' as const, icon: Flame, label: 'Spicy', color: 'text-brand-orange' },
                    { key: 'vegetarian' as const, icon: Leaf, label: 'Vegetarian', color: 'text-brand-green' },
                    { key: 'isNew' as const, icon: Sparkles, label: 'New', color: 'text-brand-purple' },
                    { key: 'featured' as const, icon: Star, label: 'Featured', color: 'text-brand-yellow' },
                  ].map(f => (
                    <button
                      key={f.key}
                      onClick={() => toggleFilter(f.key)}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded border-2 transition-all ${
                        filters[f.key]
                          ? 'border-brand-red bg-brand-red/5 font-bold'
                          : 'border-transparent hover:border-gray-200'
                      }`}
                    >
                      <f.icon size={16} className={f.color} />
                      <span className="font-body">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div className="bg-white border-3 border-brand-black rounded shadow-comic p-4">
                <h3 className="font-display text-lg mb-3 tracking-wide">SORT BY</h3>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value as SortOption)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded font-body focus:outline-none focus:border-brand-red"
                >
                  <option value="default">Default</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile category scroll */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`flex-shrink-0 px-4 py-2 rounded-full font-display text-sm border-2 transition-all ${
                  !selectedCategory
                    ? 'bg-brand-red text-white border-brand-black shadow-comic'
                    : 'bg-white text-brand-black border-brand-black hover:bg-gray-50'
                }`}
              >
                ALL
              </button>
              {menuCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full font-display text-sm border-2 transition-all whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-brand-red text-white border-brand-black shadow-comic'
                      : 'bg-white text-brand-black border-brand-black hover:bg-gray-50'
                  }`}
                >
                  {cat.name.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Results header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl text-brand-black tracking-wide">
                {selectedCategory
                  ? menuCategories.find(c => c.id === selectedCategory)?.name?.toUpperCase()
                  : 'ALL ITEMS'}
                <span className="text-brand-red ml-2">({filteredItems.length})</span>
              </h2>
            </div>

            {/* Item Grid */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredItems.map(item => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="font-display text-4xl text-gray-300 mb-4">NO ITEMS FOUND</div>
                <p className="text-gray-500">Try adjusting your filters or search term.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-brand-black border-t-4 border-brand-red p-4 z-40 animate-ink-drop">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 bg-brand-red text-white font-display flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
              <span className="font-body text-white">items in cart</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-display text-2xl text-brand-yellow">{cartTotal} DZD</span>
              <a
                href="/cart"
                className="btn-comic btn-comic-red text-lg px-6 py-2 border-white tracking-wider"
              >
                CHECKOUT
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
