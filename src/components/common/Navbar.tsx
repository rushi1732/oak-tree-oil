import React, { useState } from 'react';
import { useDatabase } from '../../context/DatabaseContext';
import { 
  ShoppingBag, 
  User as UserIcon, 
  ShieldCheck, 
  Menu, 
  X, 
  Search, 
  ChevronDown, 
  Package, 
  LogOut, 
  Sparkles,
  Droplets,
  HeartHandshake
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentView, 
    navigateTo, 
    cartCount, 
    cartTotal,
    setIsCartOpen, 
    currentUser, 
    logout,
    quickDemoCustomerLogin,
    quickDemoAdminLogin
  } = useDatabase();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('catalog', { search: searchQuery.trim() });
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { label: 'Home', view: 'home' as const },
    { label: 'Shop All Oils', view: 'catalog' as const },
    { label: 'Extraction Process', view: 'home' as const, hash: 'process' },
    { label: 'Why Us', view: 'home' as const, hash: 'why-us' },
    { label: 'About Brand', view: 'about' as const },
    { label: 'Contact & Mill', view: 'contact' as const },
  ];

  const handleNavClick = (view: any, hash?: string) => {
    navigateTo(view);
    setMobileMenuOpen(false);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-cream-50/95 backdrop-blur-md border-b border-cream-200/80 transition-all">
      {/* Top Value / Announcement Banner */}
      <div className="bg-forest-900 text-cream-100 px-4 py-2 text-xs font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden md:flex items-center space-x-4">
            <span className="flex items-center text-amber-400">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              100% Traditional Vaagai Wood Pressed Oils
            </span>
            <span className="text-forest-400">•</span>
            <span>Single-Origin Indian Seeds</span>
          </div>

          <div className="mx-auto md:mx-0 flex items-center space-x-2 text-center">
            <span>Free Shipping over ₹499</span>
            <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[11px] font-semibold tracking-wider">
              CODE: PURE10 (10% OFF)
            </span>
          </div>

          <div className="hidden lg:flex items-center space-x-3 text-xs">
            <button 
              onClick={quickDemoAdminLogin}
              className="text-amber-300 hover:text-amber-200 flex items-center font-semibold transition"
              title="Switch directly to demo Admin Panel"
            >
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-amber-400" />
              Admin Portal Demo
            </button>
            <span className="text-forest-400">•</span>
            <span>Support: +91 98765 43210</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <button 
            onClick={() => navigateTo('home')} 
            className="flex items-center space-x-3 text-left group focus:outline-none"
          >
            {/* Custom SVG Oak & Oil Drop Emblem */}
            <div className="w-11 h-11 rounded-xl bg-forest-800 flex items-center justify-center shadow-md group-hover:bg-forest-900 transition-colors">
              <svg className="w-7 h-7 text-amber-400" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 15 C38 25 32 40 38 52 C42 60 48 64 50 78 C52 64 58 60 62 52 C68 40 62 25 50 15 Z" fill="#D97706"/>
                <path d="M50 24 C43 32 38 42 42 50 C45 56 48 60 50 70 C52 60 55 56 58 50 C62 42 57 32 50 24 Z" fill="#FBBF24"/>
                <circle cx="50" cy="50" r="4" fill="#1B4332"/>
                <path d="M50 78 L50 88" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="font-serif tracking-tight font-bold text-2xl text-forest-900 leading-none group-hover:text-forest-700 transition">
                OAK TREE <span className="font-light text-amber-700">OIL</span>
              </div>
              <p className="text-[10px] tracking-widest uppercase text-forest-600 font-semibold mt-1">
                Wood Pressed • Pure & Natural
              </p>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(link.view, link.hash)}
                className={`text-sm font-medium tracking-wide transition-colors py-2 relative ${
                  currentView === link.view && !link.hash
                    ? 'text-forest-800 font-semibold'
                    : 'text-slate-600 hover:text-forest-800'
                }`}
              >
                {link.label}
                {currentView === link.view && !link.hash && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-forest-800 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            {/* Search Trigger */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search groundnut, sesame, coconut..."
                    autoFocus
                    className="w-48 sm:w-64 px-3 py-1.5 text-xs bg-white border border-forest-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500"
                  />
                  <button 
                    type="button" 
                    onClick={() => setSearchOpen(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search catalog"
                  className="p-2 text-slate-600 hover:text-forest-800 hover:bg-cream-100 rounded-lg transition"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Account / User Menu */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-1.5 p-2 text-slate-700 hover:text-forest-800 hover:bg-cream-100 rounded-lg transition text-xs font-medium"
              >
                <div className="w-7 h-7 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center font-semibold text-xs border border-forest-200">
                  {currentUser ? currentUser.name.charAt(0) : <UserIcon className="w-4 h-4" />}
                </div>
                <span className="hidden sm:inline-block max-w-[90px] truncate">
                  {currentUser ? currentUser.name.split(' ')[0] : 'Sign In'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* User Dropdown */}
              {userDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-premium border border-cream-200 py-2 z-50 animate-in fade-in slide-in-from-top-2"
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  {currentUser ? (
                    <>
                      <div className="px-4 py-3 border-b border-cream-100 bg-cream-50/50">
                        <p className="text-xs text-slate-500">Signed in as</p>
                        <p className="text-sm font-semibold text-slate-800 truncate">{currentUser.name}</p>
                        <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] rounded font-semibold ${
                          currentUser.role === 'admin' 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-forest-100 text-forest-800'
                        }`}>
                          {currentUser.role === 'admin' ? 'Administrator' : 'Customer Account'}
                        </span>
                      </div>

                      {currentUser.role === 'customer' ? (
                        <>
                          <button
                            onClick={() => { navigateTo('my-account'); setUserDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-cream-100 flex items-center"
                          >
                            <UserIcon className="w-4 h-4 mr-2.5 text-slate-400" />
                            My Profile & Addresses
                          </button>
                          <button
                            onClick={() => { navigateTo('my-orders'); setUserDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-cream-100 flex items-center"
                          >
                            <Package className="w-4 h-4 mr-2.5 text-slate-400" />
                            My Orders & Invoices
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => { navigateTo('admin-dashboard'); setUserDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-50 flex items-center"
                        >
                          <ShieldCheck className="w-4 h-4 mr-2.5 text-amber-600" />
                          Open Admin Dashboard
                        </button>
                      )}

                      <div className="border-t border-cream-100 my-1"></div>

                      <button
                        onClick={() => { logout(); setUserDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center"
                      >
                        <LogOut className="w-4 h-4 mr-2.5" />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="px-4 py-3 border-b border-cream-100">
                        <p className="text-xs font-medium text-slate-800">Welcome to OAK TREE Oil</p>
                        <p className="text-[11px] text-slate-500">Sign in to track orders and save addresses.</p>
                      </div>

                      <div className="p-2 space-y-1">
                        <button
                          onClick={() => { navigateTo('customer-login'); setUserDropdownOpen(false); }}
                          className="w-full py-2 px-3 text-xs font-semibold text-white bg-forest-800 hover:bg-forest-900 rounded-lg text-center transition"
                        >
                          Customer Sign In
                        </button>
                        
                        <div className="pt-2 border-t border-cream-100 text-[11px] text-slate-500 text-center font-medium">
                          Quick Demo Access:
                        </div>
                        <button
                          onClick={() => { quickDemoCustomerLogin(); setUserDropdownOpen(false); }}
                          className="w-full py-1.5 px-3 text-[11px] font-medium text-forest-800 bg-forest-50 hover:bg-forest-100 rounded-md text-left transition flex items-center justify-between"
                        >
                          <span>Demo Customer (Priya)</span>
                          <span className="text-forest-600 text-[10px]">1-Click</span>
                        </button>
                        <button
                          onClick={() => { quickDemoAdminLogin(); setUserDropdownOpen(false); }}
                          className="w-full py-1.5 px-3 text-[11px] font-medium text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-md text-left transition flex items-center justify-between"
                        >
                          <span>Store Admin Panel</span>
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Shopping Cart Pill Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center space-x-2 bg-forest-800 text-cream-50 hover:bg-forest-900 px-3.5 py-2 rounded-xl shadow-sm transition group"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-amber-400 group-hover:scale-105 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-500 text-slate-900 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-semibold tracking-wide">
                ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-forest-800 hover:bg-cream-100 rounded-lg focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cream-50 border-b border-cream-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(link.view, link.hash)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentView === link.view && !link.hash
                    ? 'bg-forest-800 text-cream-50 font-semibold'
                    : 'text-slate-700 hover:bg-cream-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-cream-200 space-y-2">
            <div className="flex items-center justify-between px-2 text-xs text-slate-500">
              <span>Quick Demo Switcher:</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { quickDemoCustomerLogin(); setMobileMenuOpen(false); }}
                className="py-2 px-3 text-xs font-medium text-forest-800 bg-forest-100 rounded-lg text-center"
              >
                Customer Mode
              </button>
              <button
                onClick={() => { quickDemoAdminLogin(); setMobileMenuOpen(false); }}
                className="py-2 px-3 text-xs font-semibold text-amber-900 bg-amber-100 rounded-lg text-center flex items-center justify-center space-x-1"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Mode</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
