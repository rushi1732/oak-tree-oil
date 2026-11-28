import React, { useState } from 'react';
import { useDatabase } from '../../context/DatabaseContext';
import { 
  ShieldCheck, 
  Droplet, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowRight, 
  Award, 
  Heart,
  RefreshCw,
  MessageSquare
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, quickDemoAdminLogin, quickDemoCustomerLogin, resetAllDemoData, showToast } = useDatabase();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes('@')) {
      setSubscribed(true);
      showToast('Welcome to OAK TREE Oil family! Use code PURE10 for 10% off.', 'success');
      setNewsletterEmail('');
    } else {
      showToast('Please enter a valid email address.', 'error');
    }
  };

  return (
    <footer className="bg-forest-950 text-cream-100 pt-16 pb-12 border-t border-forest-800/60 relative overflow-hidden">
      {/* Background Subtle Gradient & Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Feature Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-14 border-b border-forest-800/80">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-forest-900 border border-forest-700/60 flex items-center justify-center text-amber-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-cream-50">Traditional Vaagai Press</h4>
              <p className="text-xs text-forest-300">Slow RPM, unheated below 42°C</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-forest-900 border border-forest-700/60 flex items-center justify-center text-amber-400 shrink-0">
              <Droplet className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-cream-50">100% Raw & Unrefined</h4>
              <p className="text-xs text-forest-300">Zero chemicals, hexane, or bleach</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-forest-900 border border-forest-700/60 flex items-center justify-center text-amber-400 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-cream-50">Lab Tested Every Batch</h4>
              <p className="text-xs text-forest-300">Certified zero argemone or adulteration</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-forest-900 border border-forest-700/60 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-cream-50">Direct Farmer Sourcing</h4>
              <p className="text-xs text-forest-300">Fair trade Indian organic farms</p>
            </div>
          </div>
        </div>

        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-amber-400" viewBox="0 0 100 100" fill="none">
                  <path d="M50 15 C38 25 32 40 38 52 C42 60 48 64 50 78 C52 64 58 60 62 52 C68 40 62 25 50 15 Z" fill="#D97706"/>
                  <path d="M50 24 C43 32 38 42 42 50 C45 56 48 60 50 70 C52 60 55 56 58 50 C62 42 57 32 50 24 Z" fill="#FBBF24"/>
                  <circle cx="50" cy="50" r="4" fill="#1B4332"/>
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-cream-50">
                  OAK TREE <span className="font-light text-amber-400">OIL</span>
                </span>
                <p className="text-[10px] tracking-widest uppercase text-forest-400 font-semibold">
                  Pure Goodness • Naturally Extracted
                </p>
              </div>
            </div>

            <p className="text-sm text-forest-200 leading-relaxed max-w-sm">
              We revive the ancient Indian science of cold-pressing edible oils using sustainable Vaagai timber churners. Preserving essential micro-nutrients, natural phytosterols, and uncompromised culinary aroma for your family’s wellness.
            </p>

            <div className="pt-2">
              <p className="text-xs font-semibold text-amber-300 uppercase tracking-wider mb-2">
                FSSAI Lic. No. 11524022000341 (Demo)
              </p>
              <div className="flex items-center space-x-4 text-xs text-forest-300">
                <span className="bg-forest-900 border border-forest-700 px-2.5 py-1 rounded">100% Cold-Pressed</span>
                <span className="bg-forest-900 border border-forest-700 px-2.5 py-1 rounded">Wood Ghani</span>
                <span className="bg-forest-900 border border-forest-700 px-2.5 py-1 rounded">Unrefined</span>
              </div>
            </div>
          </div>

          {/* Catalog Categories */}
          <div>
            <h4 className="text-sm font-bold text-cream-50 tracking-wider uppercase mb-4">Pure Oils</h4>
            <ul className="space-y-2.5 text-xs text-forest-200">
              <li>
                <button onClick={() => navigateTo('catalog', { category: 'Groundnut Oil' })} className="hover:text-amber-400 transition">
                  Wood Pressed Groundnut Oil
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('catalog', { category: 'Coconut Oil' })} className="hover:text-amber-400 transition">
                  Extra Virgin Coconut Oil
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('catalog', { category: 'Sesame Oil' })} className="hover:text-amber-400 transition">
                  Traditional Gingelly Sesame Oil
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('catalog', { category: 'Sunflower Oil' })} className="hover:text-amber-400 transition">
                  Cold Pressed Sunflower Oil
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('catalog', { category: 'Mustard Oil' })} className="hover:text-amber-400 transition">
                  Kachi Ghani Mustard Oil
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('catalog', { category: 'Specialty Oils' })} className="hover:text-amber-400 transition">
                  Cold Pressed Safflower (Kardi)
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links & Information */}
          <div>
            <h4 className="text-sm font-bold text-cream-50 tracking-wider uppercase mb-4">Learn & Support</h4>
            <ul className="space-y-2.5 text-xs text-forest-200">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-amber-400 transition">
                  About Our Heritage
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('home', { hash: 'process' })} className="hover:text-amber-400 transition">
                  Traditional Extraction Process
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('home', { hash: 'why-us' })} className="hover:text-amber-400 transition">
                  Refined vs Wood Pressed
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-amber-400 transition">
                  Visit Oil Mill & Contact
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('my-orders')} className="hover:text-amber-400 transition">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('customer-login')} className="hover:text-amber-400 transition">
                  Customer Sign In
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h4 className="text-sm font-bold text-cream-50 tracking-wider uppercase mb-4">Purity Newsletter</h4>
            <p className="text-xs text-forest-300 mb-3">
              Get traditional seasonal recipes, harvest updates, and ₹100 off your first cold-pressed oil order.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-3 py-2 text-xs bg-forest-900 border border-forest-700 rounded-lg text-cream-100 placeholder-forest-400 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="w-full py-2 px-3 bg-amber-600 hover:bg-amber-500 text-slate-900 font-semibold text-xs rounded-lg transition flex items-center justify-center space-x-1"
              >
                <span>Subscribe & Get Code</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-forest-800/80 text-[11px] text-forest-300 space-y-1">
              <p className="flex items-center">
                <MapPin className="w-3.5 h-3.5 mr-1.5 text-amber-400 shrink-0" />
                <span>Pune-Bangalore National Highway, Maharashtra</span>
              </p>
              <p className="flex items-center">
                <Phone className="w-3.5 h-3.5 mr-1.5 text-amber-400 shrink-0" />
                <span>+91 98765 43210</span>
              </p>
            </div>
          </div>

        </div>

        {/* Client Demo Switcher Bar & Bottom Legal */}
        <div className="pt-8 border-t border-forest-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-forest-400 gap-4">
          
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-cream-200 font-medium">Demo Control Center:</span>
            <button
              onClick={quickDemoCustomerLogin}
              className="bg-forest-900 hover:bg-forest-800 text-forest-200 px-2.5 py-1 rounded border border-forest-700 transition"
            >
              Demo Customer View
            </button>
            <button
              onClick={quickDemoAdminLogin}
              className="bg-amber-950/80 hover:bg-amber-900/80 text-amber-300 px-2.5 py-1 rounded border border-amber-700/60 transition flex items-center space-x-1"
            >
              <ShieldCheck className="w-3 h-3 text-amber-400" />
              <span>Admin Panel View</span>
            </button>
            <button
              onClick={resetAllDemoData}
              className="hover:text-cream-100 flex items-center space-x-1 text-forest-300 underline transition"
              title="Reset orders and stock to clean presentation state"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Demo State</span>
            </button>
          </div>

          <div className="flex items-center space-x-4 text-[11px]">
            <span>© 2026 OAK TREE Oil Private Limited. All rights reserved.</span>
            <span className="text-forest-600">•</span>
            <span>Handcrafted for Authentic Indian Culinary Health</span>
          </div>

        </div>

      </div>
    </footer>
  );
};
