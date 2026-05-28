'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, Shield, Truck, User, Save, X, Mail, Phone, Lock } from 'lucide-react';

interface Account {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'RESTAURANT_OWNER' | 'STAFF' | 'DELIVERY_AGENT';
  isActive: boolean;
  createdAt: string;
}

const sampleAccounts: Account[] = [
  { id: '1', firstName: 'Admin', lastName: '911', email: 'admin@911foodies.com', phone: '0561306420', role: 'RESTAURANT_OWNER', isActive: true, createdAt: '2024-01-01' },
  { id: '2', firstName: 'Karim', lastName: 'Djellali', email: 'karim@911foodies.com', phone: '0555123456', role: 'DELIVERY_AGENT', isActive: true, createdAt: '2024-01-05' },
  { id: '3', firstName: 'Nassim', lastName: 'Rahmani', email: 'nassim@911foodies.com', phone: '0666234567', role: 'DELIVERY_AGENT', isActive: true, createdAt: '2024-01-08' },
  { id: '4', firstName: 'Amina', lastName: 'Boudiaf', email: 'amina@911foodies.com', phone: '0777345678', role: 'STAFF', isActive: true, createdAt: '2024-01-10' },
  { id: '5', firstName: 'Yacine', lastName: 'Hadj', email: 'yacine@911foodies.com', phone: '0555456789', role: 'DELIVERY_AGENT', isActive: false, createdAt: '2024-01-12' },
];

const roleConfig = {
  RESTAURANT_OWNER: { label: 'Owner', color: 'bg-brand-red/10 text-brand-red', icon: Shield },
  STAFF: { label: 'Staff', color: 'bg-brand-blue-bright/10 text-brand-blue-bright', icon: User },
  DELIVERY_AGENT: { label: 'Delivery', color: 'bg-brand-purple/10 text-brand-purple', icon: Truck },
};

export default function AccountsPage() {
  const [accounts, setAccounts] = useState(sampleAccounts);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    role: 'DELIVERY_AGENT' as Account['role'], password: '',
  });

  const handleSave = () => {
    if (editingId) {
      setAccounts(accs => accs.map(a => a.id === editingId ? {
        ...a, firstName: form.firstName, lastName: form.lastName,
        email: form.email, phone: form.phone, role: form.role,
      } : a));
    } else {
      setAccounts(accs => [...accs, {
        id: `acc-${Date.now()}`, firstName: form.firstName, lastName: form.lastName,
        email: form.email, phone: form.phone, role: form.role,
        isActive: true, createdAt: new Date().toISOString().split('T')[0],
      }]);
    }
    setShowForm(false);
    setEditingId(null);
    setForm({ firstName: '', lastName: '', email: '', phone: '', role: 'DELIVERY_AGENT', password: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-brand-black tracking-wide">ACCOUNTS</h1>
          <p className="font-body font-bold text-gray-500 mt-1">Manage staff and delivery accounts</p>
        </div>
        <button onClick={() => { setShowForm(true); setEditingId(null); setForm({ firstName: '', lastName: '', email: '', phone: '', role: 'DELIVERY_AGENT', password: '' }); }}
          className="btn-comic btn-comic-red px-5 py-2.5 text-sm tracking-wider">
          <Plus size={18} /> ADD ACCOUNT
        </button>
      </div>

      {/* Role summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { role: 'RESTAURANT_OWNER', label: 'Owners', count: accounts.filter(a => a.role === 'RESTAURANT_OWNER').length },
          { role: 'STAFF', label: 'Staff', count: accounts.filter(a => a.role === 'STAFF').length },
          { role: 'DELIVERY_AGENT', label: 'Drivers', count: accounts.filter(a => a.role === 'DELIVERY_AGENT').length },
        ].map(r => {
          const cfg = roleConfig[r.role as keyof typeof roleConfig];
          return (
            <div key={r.role} className={`stat-card stat-card-${r.role === 'RESTAURANT_OWNER' ? 'red' : r.role === 'STAFF' ? 'blue' : 'purple'}`}>
              <cfg.icon size={24} className={cfg.color.split(' ')[1]} />
              <p className="font-display text-2xl mt-2">{r.count}</p>
              <p className="font-body font-bold text-sm text-gray-500">{r.label}</p>
            </div>
          );
        })}
      </div>

      {/* Form */}
      {showForm && (
        <div className="comic-card p-6 animate-ink-drop">
          <h3 className="font-display text-xl mb-4 tracking-wide">{editingId ? 'EDIT ACCOUNT' : 'CREATE ACCOUNT'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-display text-sm block mb-1"><User size={12} className="inline" /> FIRST NAME</label>
              <input type="text" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm block mb-1">LAST NAME</label>
              <input type="text" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm block mb-1"><Mail size={12} className="inline" /> EMAIL</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm block mb-1"><Phone size={12} className="inline" /> PHONE</label>
              <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
            </div>
            <div>
              <label className="font-display text-sm block mb-1">ROLE</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value as Account['role'] })}
                className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-display text-sm focus:outline-none focus:border-brand-red">
                <option value="DELIVERY_AGENT">Delivery Agent</option>
                <option value="STAFF">Staff</option>
                <option value="RESTAURANT_OWNER">Owner / Admin</option>
              </select>
            </div>
            {!editingId && (
              <div>
                <label className="font-display text-sm block mb-1"><Lock size={12} className="inline" /> PASSWORD</label>
                <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                  className="w-full px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red" />
              </div>
            )}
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

      {/* Accounts List */}
      <div className="space-y-2">
        {accounts.map(acc => {
          const cfg = roleConfig[acc.role];
          return (
            <div key={acc.id} className="comic-card p-4 flex items-center gap-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-red to-brand-orange rounded-full flex items-center justify-center text-white font-display border-2 border-brand-black">
                {acc.firstName.charAt(0)}{acc.lastName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-sm">{acc.firstName} {acc.lastName}</h3>
                  <span className={`font-display text-[11px] px-2 py-0.5 rounded-full ${cfg.color}`}>
                    {cfg.label.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-gray-400 font-mono">{acc.email}</p>
              </div>
              <span className="text-sm text-gray-400 hidden md:block font-body font-bold">{acc.phone}</span>
              <div className={`w-3 h-3 rounded-full ${acc.isActive ? 'bg-brand-green' : 'bg-gray-300'}`} />
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => { setForm({ firstName: acc.firstName, lastName: acc.lastName, email: acc.email, phone: acc.phone, role: acc.role, password: '' }); setEditingId(acc.id); setShowForm(true); }}
                  className="p-1.5 hover:bg-brand-yellow/20 rounded"><Pencil size={14} className="text-brand-orange" /></button>
                <button onClick={() => setAccounts(as2 => as2.map(a => a.id === acc.id ? { ...a, isActive: !a.isActive } : a))}
                  className="p-1.5 hover:bg-brand-green/20 rounded"><span className="text-xs">{acc.isActive ? '🟢' : '⚪'}</span></button>
                <button onClick={() => setAccounts(as2 => as2.filter(a => a.id !== acc.id))}
                  className="p-1.5 hover:bg-brand-red/20 rounded"><Trash2 size={14} className="text-brand-red" /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
