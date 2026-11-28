import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { 
  User as UserIcon, 
  Lock, 
  Mail, 
  Phone, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck,
  Eye,
  EyeOff
} from 'lucide-react';

export const CustomerAuthView: React.FC = () => {
  const { 
    currentUser, 
    loginAsCustomer, 
    registerCustomer, 
    quickDemoCustomerLogin, 
    navigateTo, 
    showToast 
  } = useDatabase();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  // If already logged in as customer, redirect to my-account
  if (currentUser && currentUser.role === 'customer') {
    return (
      <div className="py-20 text-center max-w-md mx-auto px-4 bg-cream-50">
        <div className="bg-white p-8 rounded-3xl border border-cream-200 shadow-soft space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-forest-100 text-forest-800 flex items-center justify-center font-bold text-xl">
            {currentUser.name.charAt(0)}
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">
            Welcome, {currentUser.name}!
          </h2>
          <p className="text-xs text-slate-500">
            You are currently signed in as {currentUser.email}.
          </p>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => navigateTo('my-account')}
              className="flex-1 py-2.5 bg-forest-800 text-cream-50 text-xs font-semibold rounded-xl hover:bg-forest-900 transition"
            >
              My Profile
            </button>
            <button
              onClick={() => navigateTo('my-orders')}
              className="flex-1 py-2.5 bg-cream-100 text-forest-900 text-xs font-semibold rounded-xl border border-cream-300 hover:bg-cream-200 transition"
            >
              My Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Please enter your email.', 'error');
      return;
    }
    const success = loginAsCustomer(email.trim());
    if (success) {
      navigateTo('my-account');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      showToast('Please complete all registration fields.', 'error');
      return;
    }
    registerCustomer(fullName.trim(), email.trim(), phone.trim());
    navigateTo('my-account');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setResetSent(true);
      showToast(`Password reset link sent to ${email}`, 'success');
    }
  };

  return (
    <div className="bg-cream-50 min-h-screen py-16 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-4">
        
        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-cream-200 shadow-premium p-6 sm:p-8 space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-forest-800 flex items-center justify-center text-amber-400 shadow-md">
              <svg className="w-7 h-7" viewBox="0 0 100 100" fill="none">
                <path d="M50 15 C38 25 32 40 38 52 C42 60 48 64 50 78 C52 64 58 60 62 52 C68 40 62 25 50 15 Z" fill="#D97706"/>
                <path d="M50 24 C43 32 38 42 42 50 C45 56 48 60 50 70 C52 60 55 56 58 50 C62 42 57 32 50 24 Z" fill="#FBBF24"/>
                <circle cx="50" cy="50" r="4" fill="#1B4332"/>
              </svg>
            </div>
            
            <h1 className="font-serif text-2xl font-bold text-forest-950">
              {mode === 'login' ? 'Customer Sign In' : mode === 'register' ? 'Create Customer Account' : 'Reset Password'}
            </h1>
            <p className="text-xs text-slate-500">
              {mode === 'login'
                ? 'Sign in to access your orders, track shipments & saved addresses.'
                : mode === 'register'
                ? 'Join OAK TREE Oil for authentic wood-pressed purity.'
                : 'Enter your email to receive recovery instructions.'}
            </p>
          </div>

          {/* Quick Demo 1-Click Access Pill */}
          <div className="p-3 bg-forest-50 rounded-2xl border border-forest-200 text-center space-y-2">
            <div className="flex items-center justify-center space-x-1 text-xs font-semibold text-forest-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Instant Presentation Demo:</span>
            </div>
            <button
              type="button"
              onClick={() => { quickDemoCustomerLogin(); navigateTo('my-account'); }}
              className="w-full py-2 px-3 bg-forest-800 hover:bg-forest-900 text-cream-50 text-xs font-semibold rounded-xl shadow-sm transition flex items-center justify-center space-x-1.5"
            >
              <span>1-Click Sign In as Priya Sharma (Customer)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <p className="text-[10px] text-slate-500">
              Demo Credentials: priya.sharma@example.com / customer123
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          {mode !== 'forgot' && (
            <div className="grid grid-cols-2 p-1 bg-cream-100 rounded-xl">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 text-xs font-bold rounded-lg transition ${
                  mode === 'login'
                    ? 'bg-white text-forest-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`py-2 text-xs font-bold rounded-lg transition ${
                  mode === 'register'
                    ? 'bg-white text-forest-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Register
              </button>
            </div>
          )}

          {/* Login Form */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya.sharma@example.com"
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[11px] text-forest-700 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-9 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-cream-50 font-bold text-xs rounded-xl shadow-md transition"
              >
                Sign In to Account
              </button>
            </form>
          )}

          {/* Registration Form */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@example.com"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 45678"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Create Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-1 text-xs text-slate-600">
                <input type="checkbox" required defaultChecked className="rounded border-cream-300 text-forest-700" />
                <span>I agree to OAK TREE Oil Terms and Privacy Policy</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-cream-50 font-bold text-xs rounded-xl shadow-md transition"
              >
                Register & Start Shopping
              </button>
            </form>
          )}

          {/* Forgot Password Flow */}
          {mode === 'forgot' && (
            <div className="space-y-4">
              {resetSent ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-xs text-emerald-900">Check Your Email</h4>
                  <p className="text-[11px] text-slate-600">
                    We've dispatched password reset instructions to <strong>{email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setMode('login'); setResetSent(false); }}
                    className="mt-2 text-xs text-forest-800 font-semibold underline"
                  >
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Account Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya.sharma@example.com"
                      className="w-full px-3 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-cream-50 font-bold text-xs rounded-xl shadow-md transition"
                  >
                    Send Reset Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="w-full text-center text-xs text-slate-500 hover:text-forest-800"
                  >
                    Cancel & Return to Login
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
