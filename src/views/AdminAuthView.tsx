import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { ShieldCheck, Lock, Mail, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';

export const AdminAuthView: React.FC = () => {
  const { currentUser, loginAsAdmin, quickDemoAdminLogin, navigateTo, showToast } = useDatabase();

  const [email, setEmail] = useState('admin@oaktreeoil.com');
  const [password, setPassword] = useState('admin123');

  // If already logged in as admin, show dashboard button
  if (currentUser && currentUser.role === 'admin') {
    return (
      <div className="py-20 text-center max-w-md mx-auto px-4 bg-cream-50">
        <div className="bg-white p-8 rounded-3xl border border-cream-200 shadow-soft space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">
            Administrator Authenticated
          </h2>
          <p className="text-xs text-slate-500">
            Signed in as {currentUser.name} ({currentUser.email}).
          </p>
          <button
            onClick={() => navigateTo('admin-dashboard')}
            className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl transition"
          >
            Open Admin Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAsAdmin(email.trim());
    if (success) {
      navigateTo('admin-dashboard');
    }
  };

  return (
    <div className="bg-forest-950 min-h-screen py-16 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        
        {/* Main Card */}
        <div className="bg-forest-900 border border-forest-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl text-cream-100">
          
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500 text-forest-950 flex items-center justify-center shadow-lg font-bold">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-cream-50">
              OAK TREE Oil Store Admin
            </h1>
            <p className="text-xs text-forest-300">
              Restricted management console. Administrative credentials required.
            </p>
          </div>

          {/* Quick Demo Pill */}
          <div className="p-3.5 bg-forest-950/80 rounded-2xl border border-amber-500/30 text-center space-y-2">
            <div className="flex items-center justify-center space-x-1.5 text-xs font-semibold text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Client Demo Access:</span>
            </div>
            <button
              type="button"
              onClick={quickDemoAdminLogin}
              className="w-full py-2.5 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow transition flex items-center justify-center space-x-2"
            >
              <span>1-Click Enter Store Admin Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-forest-400">
              Demo Credentials: admin@oaktreeoil.com / admin123
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-forest-200 mb-1">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-forest-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@oaktreeoil.com"
                  className="w-full pl-9 pr-3 py-2.5 text-xs bg-forest-950 border border-forest-700 rounded-xl focus:outline-none focus:border-amber-400 text-cream-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-200 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-forest-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 text-xs bg-forest-950 border border-forest-700 rounded-xl focus:outline-none focus:border-amber-400 text-cream-100"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-md transition"
            >
              Authorize & Enter
            </button>
          </form>

          <div className="text-center pt-2 border-t border-forest-800 text-xs text-forest-400">
            <button onClick={() => navigateTo('home')} className="hover:text-cream-100 underline">
              Return to Public Storefront
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
