'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, GripVertical, Save, X } from 'lucide-react';
import { menuCategories } from '@/lib/menu-data';

interface Category {
  id: string;
  name: string;
  nameAr: string;
  itemCount: number;
  isActive: boolean;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(
    menuCategories.map(c => ({ id: c.id, name: c.name, nameAr: c.nameAr || '', itemCount: c.items.length, isActive: true }))
  );
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', nameAr: '' });

  const handleSave = () => {
    if (editingId) {
      setCategories(cats => cats.map(c => c.id === editingId ? { ...c, name: form.name, nameAr: form.nameAr } : c));
    } else {
      setCategories(cats => [...cats, {
        id: `cat-new-${Date.now()}`,
        name: form.name,
        nameAr: form.nameAr,
        itemCount: 0,
        isActive: true,
      }]);
    }
    setForm({ name: '', nameAr: '' });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (cat: Category) => {
    setForm({ name: cat.name, nameAr: cat.nameAr });
    setEditingId(cat.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setCategories(cats => cats.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-brand-black tracking-wide">CATEGORIES</h1>
          <p className="font-body font-bold text-gray-500 mt-1">Manage your menu categories (فئات)</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: '', nameAr: '' }); }}
          className="btn-comic btn-comic-red px-5 py-2.5 text-sm tracking-wider"
        >
          <Plus size={18} /> ADD CATEGORY
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="comic-card p-6 animate-ink-drop">
          <h3 className="font-display text-xl mb-4 tracking-wide">
            {editingId ? 'EDIT CATEGORY' : 'NEW CATEGORY'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">NAME (ENGLISH)</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Wood Fired Pizza"
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red transition-colors"
              />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">الاسم (عربي)</label>
              <input
                type="text"
                value={form.nameAr}
                onChange={e => setForm({ ...form, nameAr: e.target.value })}
                placeholder="مثال: بيتزا حطب"
                dir="rtl"
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-arabic focus:outline-none focus:border-brand-red transition-colors"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSave} className="btn-comic btn-comic-red px-5 py-2 text-sm tracking-wider">
              <Save size={16} /> {editingId ? 'UPDATE' : 'CREATE'}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="btn-comic btn-comic-white px-5 py-2 text-sm tracking-wider">
              <X size={16} /> CANCEL
            </button>
          </div>
        </div>
      )}

      {/* Categories List */}
      <div className="space-y-2">
        {categories.map((cat, i) => (
          <div key={cat.id} className="comic-card p-4 flex items-center gap-4 group">
            <GripVertical size={18} className="text-gray-300 cursor-grab" />
            <div className="w-10 h-10 bg-gradient-to-br from-brand-red to-brand-orange rounded-lg flex items-center justify-center text-white font-display text-lg border-2 border-brand-black">
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-lg">{cat.name}</h3>
              <p className="font-arabic text-sm text-gray-400" dir="rtl">{cat.nameAr}</p>
            </div>
            <span className="font-display text-sm text-gray-400 hidden sm:block">{cat.itemCount} items</span>
            <div className={`w-3 h-3 rounded-full ${cat.isActive ? 'bg-brand-green' : 'bg-gray-300'}`} />
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => handleEdit(cat)} className="p-2 hover:bg-brand-yellow/20 rounded-lg transition-colors">
                <Pencil size={16} className="text-brand-orange" />
              </button>
              <button onClick={() => handleDelete(cat.id)} className="p-2 hover:bg-brand-red/20 rounded-lg transition-colors">
                <Trash2 size={16} className="text-brand-red" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
