'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, Users, MessageSquare, ArrowLeft, CheckCircle } from 'lucide-react';

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', date: '', time: '', guests: '2', occasion: '', notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-surface-page flex items-center justify-center">
        <div className="text-center px-4 animate-burst-in">
          <CheckCircle size={80} className="mx-auto mb-6 text-green-500" />
          <h1 className="font-display text-4xl text-brand-black mb-4 tracking-wide">RESERVATION CONFIRMED!</h1>
          <p className="text-gray-600 mb-2 text-lg">We&apos;ll see you on {form.date} at {form.time}</p>
          <p className="text-gray-500 mb-8">A confirmation will be sent to your phone.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-xl px-8 py-4 bg-brand-red text-white border-3 border-brand-black rounded shadow-comic-lg hover:shadow-comic-hover hover:-translate-y-1 transition-all tracking-wider"
          >
            BACK TO HOME
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-page">
      {/* Header */}
      <div className="bg-brand-black py-8 border-b-4 border-brand-red halftone-bg-dense">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4">
            <ArrowLeft size={18} />
            <span className="font-body">Back to Home</span>
          </Link>
          <h1 className="font-display text-4xl sm:text-6xl text-brand-red tracking-wider">
            BOOK A TABLE
          </h1>
          <p className="font-arabic text-lg text-gray-400 mt-2" dir="rtl">احجز طاولة</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <form onSubmit={handleSubmit} className="bg-white border-3 border-brand-black rounded shadow-comic-lg p-8 space-y-6">
          <div className="text-center mb-6">
            <span className="comic-stamp text-sm animate-stamp">RESERVE NOW</span>
          </div>

          {/* Name */}
          <div>
            <label className="font-display text-sm tracking-wide block mb-2">YOUR NAME</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name..."
              className="w-full px-4 py-3 border-2 border-brand-black rounded font-body focus:outline-none focus:border-brand-red transition-colors"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="font-display text-sm tracking-wide block mb-2">PHONE NUMBER</label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              placeholder="0561..."
              className="w-full px-4 py-3 border-2 border-brand-black rounded font-body focus:outline-none focus:border-brand-red transition-colors"
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-display text-sm tracking-wide block mb-2 flex items-center gap-1">
                <Calendar size={14} /> DATE
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                className="w-full px-4 py-3 border-2 border-brand-black rounded font-body focus:outline-none focus:border-brand-red transition-colors"
              />
            </div>
            <div>
              <label className="font-display text-sm tracking-wide block mb-2 flex items-center gap-1">
                <Clock size={14} /> TIME
              </label>
              <select
                required
                value={form.time}
                onChange={e => setForm({ ...form, time: e.target.value })}
                className="w-full px-4 py-3 border-2 border-brand-black rounded font-body focus:outline-none focus:border-brand-red transition-colors"
              >
                <option value="">Select time</option>
                {Array.from({ length: 28 }, (_, i) => {
                  const hour = Math.floor(i / 2) + 9;
                  const min = i % 2 === 0 ? '00' : '30';
                  if (hour > 22) return null;
                  return <option key={i} value={`${hour}:${min}`}>{`${hour}:${min}`}</option>;
                })}
              </select>
            </div>
          </div>

          {/* Guests */}
          <div>
            <label className="font-display text-sm tracking-wide block mb-2 flex items-center gap-1">
              <Users size={14} /> NUMBER OF GUESTS
            </label>
            <select
              value={form.guests}
              onChange={e => setForm({ ...form, guests: e.target.value })}
              className="w-full px-4 py-3 border-2 border-brand-black rounded font-body focus:outline-none focus:border-brand-red transition-colors"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map(n => (
                <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>

          {/* Occasion */}
          <div>
            <label className="font-display text-sm tracking-wide block mb-2">OCCASION (OPTIONAL)</label>
            <select
              value={form.occasion}
              onChange={e => setForm({ ...form, occasion: e.target.value })}
              className="w-full px-4 py-3 border-2 border-brand-black rounded font-body focus:outline-none focus:border-brand-red transition-colors"
            >
              <option value="">None</option>
              <option value="birthday">Birthday</option>
              <option value="anniversary">Anniversary</option>
              <option value="business">Business Meeting</option>
              <option value="family">Family Gathering</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="font-display text-sm tracking-wide block mb-2 flex items-center gap-1">
              <MessageSquare size={14} /> SPECIAL REQUESTS
            </label>
            <textarea
              value={form.notes}
              onChange={e => setForm({ ...form, notes: e.target.value })}
              placeholder="Any dietary requirements, preferences..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-brand-black rounded font-body focus:outline-none focus:border-brand-red transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full font-display text-xl py-4 bg-brand-red text-white border-3 border-brand-black rounded shadow-comic-lg hover:shadow-comic-hover hover:-translate-y-0.5 transition-all tracking-wider active:translate-y-0 active:shadow-comic"
          >
            CONFIRM RESERVATION
          </button>

          <p className="text-center text-sm text-gray-500 font-body">
            You can also call us at <a href="tel:0561306420" className="text-brand-red font-bold">0561.306.420</a> to book
          </p>
        </form>
      </div>
    </div>
  );
}
