'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, Calendar, Save, X, Zap } from 'lucide-react';

interface Offer {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  discountType: 'PERCENTAGE' | 'FIXED' | 'BOGO';
  discountValue: number;
  minOrderAmount?: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

const sampleOffers: Offer[] = [
  { id: '1', title: 'Grand Opening Special', titleAr: 'عرض الافتتاح', description: '20% off on all pizzas!', discountType: 'PERCENTAGE', discountValue: 20, startDate: '2024-01-01', endDate: '2024-02-01', isActive: true },
  { id: '2', title: 'Free Delivery Week', titleAr: 'أسبوع التوصيل المجاني', description: 'Free delivery on orders over 1500 DZD', discountType: 'FIXED', discountValue: 200, minOrderAmount: 1500, startDate: '2024-01-15', endDate: '2024-01-22', isActive: true },
  { id: '3', title: 'Buy 1 Get 1 Burgers', titleAr: 'اشتري 1 واحصل 1 مجاناً', description: 'Buy any burger and get a second free!', discountType: 'BOGO', discountValue: 100, startDate: '2024-01-20', endDate: '2024-01-25', isActive: false },
];

export default function OffersPage() {
  const [offers, setOffers] = useState<Offer[]>(sampleOffers);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '', titleAr: '', description: '',
    discountType: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED' | 'BOGO',
    discountValue: '', minOrderAmount: '',
    startDate: '', endDate: '',
  });

  const handleSave = () => {
    const offer: Offer = {
      id: editingId || `offer-${Date.now()}`,
      title: form.title, titleAr: form.titleAr, description: form.description,
      discountType: form.discountType, discountValue: Number(form.discountValue),
      minOrderAmount: form.minOrderAmount ? Number(form.minOrderAmount) : undefined,
      startDate: form.startDate, endDate: form.endDate, isActive: true,
    };
    if (editingId) {
      setOffers(os => os.map(o => o.id === editingId ? offer : o));
    } else {
      setOffers(os => [...os, offer]);
    }
    setShowForm(false);
    setEditingId(null);
    setForm({ title: '', titleAr: '', description: '', discountType: 'PERCENTAGE', discountValue: '', minOrderAmount: '', startDate: '', endDate: '' });
  };

  const discountBadge = (offer: Offer) => {
    switch (offer.discountType) {
      case 'PERCENTAGE': return `${offer.discountValue}% OFF`;
      case 'FIXED': return `${offer.discountValue} DZD OFF`;
      case 'BOGO': return 'BUY 1 GET 1';
    }
  };

  const discountColor = (type: string) => {
    switch (type) {
      case 'PERCENTAGE': return 'from-brand-red to-brand-orange';
      case 'FIXED': return 'from-brand-blue to-brand-blue-bright';
      case 'BOGO': return 'from-brand-purple to-brand-pink';
      default: return 'from-brand-red to-brand-orange';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-brand-black tracking-wide">OFFERS & PROMOS</h1>
          <p className="font-body font-bold text-gray-500 mt-1">Create and manage special deals</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); }}
          className="btn-comic btn-comic-red px-5 py-2.5 text-sm tracking-wider"
        >
          <Plus size={18} /> NEW OFFER
        </button>
      </div>

      {showForm && (
        <div className="comic-card p-6 animate-ink-drop">
          <h3 className="font-display text-xl mb-4 tracking-wide">
            {editingId ? 'EDIT OFFER' : 'CREATE NEW OFFER'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">TITLE</label>
              <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Grand Opening Special" className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">العنوان (عربي)</label>
              <input type="text" value={form.titleAr} onChange={e => setForm({ ...form, titleAr: e.target.value })}
                placeholder="عرض الافتتاح" dir="rtl" className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-arabic focus:outline-none focus:border-brand-red" />
            </div>
            <div className="md:col-span-2">
              <label className="font-display text-sm tracking-wide block mb-1">DESCRIPTION</label>
              <input type="text" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the offer..." className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">DISCOUNT TYPE</label>
              <select value={form.discountType} onChange={e => setForm({ ...form, discountType: e.target.value as 'PERCENTAGE' | 'FIXED' | 'BOGO' })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-display text-sm focus:outline-none focus:border-brand-red">
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FIXED">Fixed Amount (DZD)</option>
                <option value="BOGO">Buy One Get One</option>
              </select>
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">VALUE</label>
              <input type="number" value={form.discountValue} onChange={e => setForm({ ...form, discountValue: e.target.value })}
                placeholder="20" className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-display focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">START DATE</label>
              <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-1">END DATE</label>
              <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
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

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {offers.map(offer => (
          <div key={offer.id} className="comic-card overflow-hidden group">
            <div className={`bg-gradient-to-r ${discountColor(offer.discountType)} p-6 text-center relative`}>
              <div className="absolute inset-0 comic-dots-overlay opacity-20" />
              <Zap size={24} className="mx-auto mb-2 text-white relative z-10" />
              <p className="font-display text-3xl text-white relative z-10">{discountBadge(offer)}</p>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-lg">{offer.title}</h3>
                  <p className="font-arabic text-sm text-gray-400" dir="rtl">{offer.titleAr}</p>
                </div>
                <div className={`w-3 h-3 rounded-full ${offer.isActive ? 'bg-brand-green' : 'bg-gray-300'}`} />
              </div>
              <p className="text-sm text-gray-500 mt-2 font-body font-bold">{offer.description}</p>
              <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                <Calendar size={12} />
                <span className="font-mono">{offer.startDate} → {offer.endDate}</span>
              </div>
              <div className="flex gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => { setForm({ ...offer, discountValue: String(offer.discountValue), minOrderAmount: offer.minOrderAmount ? String(offer.minOrderAmount) : '' }); setEditingId(offer.id); setShowForm(true); }}
                  className="p-1.5 hover:bg-brand-yellow/20 rounded"><Pencil size={14} className="text-brand-orange" /></button>
                <button onClick={() => setOffers(os => os.filter(o => o.id !== offer.id))}
                  className="p-1.5 hover:bg-brand-red/20 rounded"><Trash2 size={14} className="text-brand-red" /></button>
                <button onClick={() => setOffers(os => os.map(o => o.id === offer.id ? { ...o, isActive: !o.isActive } : o))}
                  className="p-1.5 hover:bg-brand-green/20 rounded ml-auto">
                  <span className="text-xs font-display">{offer.isActive ? 'DEACTIVATE' : 'ACTIVATE'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
