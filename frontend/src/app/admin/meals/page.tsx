'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Pencil, Trash2, Search, Upload, X, Save, ImageIcon, Flame, Leaf, Sparkles } from 'lucide-react';
import { menuItems, menuCategories } from '@/lib/menu-data';

interface Meal {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  category: string;
  description: string;
  image: string | null;
  isSpicy: boolean;
  isVegetarian: boolean;
  isNew: boolean;
  isActive: boolean;
}

export default function MealsPage() {
  const [meals, setMeals] = useState<Meal[]>(
    menuItems.slice(0, 30).map(m => ({
      id: m.id,
      name: m.name,
      nameAr: m.nameAr || '',
      price: m.price,
      category: m.categoryId,
      description: m.description || '',
      image: null,
      isSpicy: m.isSpicy || false,
      isVegetarian: m.isVegetarian || false,
      isNew: m.isNew || false,
      isActive: true,
    }))
  );
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', nameAr: '', price: '', category: '', description: '',
    isSpicy: false, isVegetarian: false, isNew: false
  });

  const filteredMeals = meals.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.nameAr.includes(search);
    const matchFilter = filter === 'all' || m.category === filter;
    return matchSearch && matchFilter;
  });

  const handleSave = () => {
    if (editingId) {
      setMeals(ms => ms.map(m => m.id === editingId ? {
        ...m, name: form.name, nameAr: form.nameAr, price: Number(form.price),
        category: form.category, description: form.description,
        isSpicy: form.isSpicy, isVegetarian: form.isVegetarian, isNew: form.isNew,
      } : m));
    } else {
      setMeals(ms => [...ms, {
        id: `meal-new-${Date.now()}`,
        name: form.name, nameAr: form.nameAr, price: Number(form.price),
        category: form.category, description: form.description, image: null,
        isSpicy: form.isSpicy, isVegetarian: form.isVegetarian, isNew: form.isNew, isActive: true,
      }]);
    }
    setShowForm(false);
    setEditingId(null);
    setForm({ name: '', nameAr: '', price: '', category: '', description: '', isSpicy: false, isVegetarian: false, isNew: false });
  };

  const handleEdit = (meal: Meal) => {
    setForm({
      name: meal.name, nameAr: meal.nameAr, price: String(meal.price),
      category: meal.category, description: meal.description,
      isSpicy: meal.isSpicy, isVegetarian: meal.isVegetarian, isNew: meal.isNew,
    });
    setEditingId(meal.id);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl text-brand-black tracking-wide">MEALS</h1>
          <p className="font-body font-bold text-gray-500 mt-1">Manage menu items with images</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: '', nameAr: '', price: '', category: '', description: '', isSpicy: false, isVegetarian: false, isNew: false }); }}
          className="btn-comic btn-comic-red px-5 py-2.5 text-sm tracking-wider"
        >
          <Plus size={18} /> ADD MEAL
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search meals..."
            className="w-full pl-10 pr-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red transition-colors"
          />
        </div>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-4 py-2.5 border-3 border-brand-black rounded font-display text-sm focus:outline-none focus:border-brand-red transition-colors"
        >
          <option value="all">ALL CATEGORIES</option>
          {menuCategories.map(c => (
            <option key={c.id} value={c.id}>{c.name.toUpperCase()}</option>
          ))}
        </select>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="comic-card p-6 animate-ink-drop">
          <h3 className="font-display text-xl mb-4 tracking-wide">
            {editingId ? 'EDIT MEAL' : 'ADD NEW MEAL'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">NAME</label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. American Burger" className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">الاسم (عربي)</label>
              <input type="text" value={form.nameAr} onChange={e => setForm({ ...form, nameAr: e.target.value })}
                placeholder="برغر أمريكي" dir="rtl" className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-arabic focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">PRICE (DZD)</label>
              <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                placeholder="900" className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-display focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">CATEGORY</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-display text-sm focus:outline-none focus:border-brand-red">
                <option value="">Select category...</option>
                {menuCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="font-display text-sm tracking-wide block mb-1">DESCRIPTION</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the meal..." rows={2}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red resize-none" />
            </div>
          </div>

          {/* Image upload area */}
          <div className="mb-4">
            <label className="font-display text-sm tracking-wide block mb-2">
              MEAL IMAGE <span className="text-gray-400 font-body">(transparent background preferred)</span>
            </label>
            <div className="border-3 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-brand-red hover:bg-brand-red/5 transition-all cursor-pointer">
              <Upload size={32} className="mx-auto mb-2 text-gray-300" />
              <p className="font-display text-sm text-gray-400">DROP IMAGE HERE OR CLICK TO UPLOAD</p>
              <p className="text-xs text-gray-300 mt-1">PNG with transparent background recommended</p>
              <input type="file" accept="image/*" className="hidden" />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex gap-4 flex-wrap mb-4">
            {[
              { key: 'isSpicy', label: 'SPICY', icon: Flame, color: 'text-brand-orange' },
              { key: 'isVegetarian', label: 'VEGETARIAN', icon: Leaf, color: 'text-brand-green' },
              { key: 'isNew', label: 'NEW ITEM', icon: Sparkles, color: 'text-brand-purple' },
            ].map(toggle => (
              <button
                key={toggle.key}
                onClick={() => setForm({ ...form, [toggle.key]: !form[toggle.key as keyof typeof form] })}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 font-display text-sm transition-all ${
                  form[toggle.key as keyof typeof form]
                    ? 'bg-brand-black text-white border-brand-black'
                    : 'bg-white text-gray-500 border-gray-300 hover:border-brand-black'
                }`}
              >
                <toggle.icon size={14} className={form[toggle.key as keyof typeof form] ? 'text-white' : toggle.color} />
                {toggle.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={handleSave} className="btn-comic btn-comic-red px-5 py-2 text-sm tracking-wider">
              <Save size={16} /> {editingId ? 'UPDATE' : 'CREATE'}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="btn-comic btn-comic-white px-5 py-2 text-sm tracking-wider">
              <X size={16} /> CANCEL
            </button>
          </div>
        </div>
      )}

      {/* Meals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMeals.map(meal => (
          <div key={meal.id} className="comic-card overflow-hidden group">
            {/* Image placeholder */}
            <div className="h-36 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 halftone-colorful opacity-30" />
              {meal.image ? (
                <Image src={meal.image} alt={meal.name} width={200} height={144} className="h-full object-contain relative z-10" />
              ) : (
                <div className="relative z-10 text-center">
                  <ImageIcon size={32} className="mx-auto text-gray-200" />
                  <p className="text-xs text-gray-300 font-display mt-1">NO IMAGE</p>
                </div>
              )}
              <div className="absolute top-2 left-2 flex gap-1">
                {meal.isSpicy && <span className="w-6 h-6 bg-brand-orange text-white rounded-full flex items-center justify-center border border-brand-black"><Flame size={12} /></span>}
                {meal.isVegetarian && <span className="w-6 h-6 bg-brand-green text-white rounded-full flex items-center justify-center border border-brand-black"><Leaf size={12} /></span>}
                {meal.isNew && <span className="w-6 h-6 bg-brand-purple text-white rounded-full flex items-center justify-center border border-brand-black"><Sparkles size={12} /></span>}
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display text-lg truncate">{meal.name}</h3>
                  <p className="font-arabic text-sm text-gray-400 truncate" dir="rtl">{meal.nameAr}</p>
                </div>
                <span className="font-display text-lg text-brand-red whitespace-nowrap">{meal.price} DZD</span>
              </div>
              <p className="text-sm text-gray-500 truncate mt-1 font-body font-bold">{meal.description}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs font-display text-gray-400 uppercase">{meal.category.replace('-', ' ')}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(meal)} className="p-1.5 hover:bg-brand-yellow/20 rounded transition-colors">
                    <Pencil size={14} className="text-brand-orange" />
                  </button>
                  <button onClick={() => setMeals(ms => ms.filter(m => m.id !== meal.id))} className="p-1.5 hover:bg-brand-red/20 rounded transition-colors">
                    <Trash2 size={14} className="text-brand-red" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
