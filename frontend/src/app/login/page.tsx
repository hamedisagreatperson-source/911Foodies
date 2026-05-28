'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Mail, Zap } from 'lucide-react';
import { useAuthStore } from '@/store/auth';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore(s => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Demo credentials for testing
    if (email === 'admin@911foodies.com' && password === 'admin911') {
      login(
        { id: 'admin-1', email, firstName: 'Admin', lastName: '911', role: 'RESTAURANT_OWNER', phone: '0561306420' },
        'demo-token-admin'
      );
      router.push('/admin');
      return;
    }

    if (email === 'driver@911foodies.com' && password === 'driver911') {
      login(
        { id: 'driver-1', email, firstName: 'Driver', lastName: 'One', role: 'DELIVERY_AGENT', phone: '0561306421' },
        'demo-token-driver'
      );
      router.push('/delivery');
      return;
    }

    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }
      login(data.user, data.accessToken);
      if (data.user.role === 'RESTAURANT_OWNER' || data.user.role === 'SUPER_ADMIN') {
        router.push('/admin');
      } else if (data.user.role === 'DELIVERY_AGENT') {
        router.push('/delivery');
      } else {
        router.push('/');
      }
    } catch {
      setError('Unable to connect to server. Using demo mode.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 animated-dots-bg opacity-30" />
      <div className="absolute inset-0 overlay-starburst opacity-40" />

      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-red via-brand-orange to-brand-yellow" />
      <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-yellow via-brand-orange to-brand-red" />

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <div className="absolute -inset-3 bg-gradient-to-r from-brand-red/30 via-brand-orange/30 to-brand-yellow/30 rounded-full blur-xl" />
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-3 border-brand-red shadow-comic-lg mx-auto">
              <Image src="/logo.jpg" alt="911Foodies" width={96} height={96} className="object-cover" />
            </div>
          </div>
          <h1 className="font-display text-4xl text-brand-red tracking-wider mt-4">911FOODIES</h1>
          <p className="font-headline text-brand-yellow mt-1">Staff Portal</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="comic-card p-8 space-y-6">
          <div className="text-center">
            <span className="comic-stamp text-sm animate-stamp">LOGIN</span>
          </div>

          {error && (
            <div className="bg-brand-red/10 border-2 border-brand-red rounded-lg p-3 text-brand-red font-display text-sm text-center animate-shake">
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="font-display text-sm tracking-wide block mb-2 flex items-center gap-1.5">
              <Mail size={14} /> EMAIL
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red focus:shadow-glow-red transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="font-display text-sm tracking-wide block mb-2 flex items-center gap-1.5">
              <Lock size={14} /> PASSWORD
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full px-4 py-3 pr-12 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-red focus:shadow-glow-red transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-red transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-comic btn-comic-red text-xl py-4 tracking-wider disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-pulse">LOGGING IN...</span>
            ) : (
              <>
                <Zap size={20} /> SIGN IN
              </>
            )}
          </button>

          {/* Demo credentials */}
          <div className="bg-brand-yellow/10 border-2 border-brand-yellow/30 rounded-lg p-4 space-y-2">
            <p className="font-display text-sm text-brand-orange text-center tracking-wide">DEMO ACCOUNTS</p>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-white rounded p-2 border border-gray-200">
                <p className="font-display text-brand-red">Admin</p>
                <p>admin@911foodies.com</p>
                <p>admin911</p>
              </div>
              <div className="bg-white rounded p-2 border border-gray-200">
                <p className="font-display text-brand-blue-bright">Driver</p>
                <p>driver@911foodies.com</p>
                <p>driver911</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/" className="font-body font-bold text-gray-500 hover:text-brand-red transition-colors text-sm">
              &larr; Back to Website
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
