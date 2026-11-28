import React from 'react';
import { Hero } from '../components/home/Hero';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { ExtractionProcess } from '../components/home/ExtractionProcess';
import { Testimonials } from '../components/home/Testimonials';
import { useDatabase } from '../context/DatabaseContext';
import { ArrowRight, Sparkles, Shield, HeartHandshake, Award } from 'lucide-react';

export const HomeView: React.FC = () => {
  const { navigateTo } = useDatabase();

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <Hero />

      {/* Trust Ticker / Feature Badges */}
      <section className="bg-forest-900 py-6 border-y border-forest-800 text-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-2">
              <span className="block font-serif text-xl sm:text-2xl font-bold text-amber-400">100% Raw</span>
              <span className="text-xs text-forest-200 mt-1 block">Unrefined & Chemical-Free</span>
            </div>
            <div className="p-2">
              <span className="block font-serif text-xl sm:text-2xl font-bold text-amber-400">&lt; 42°C</span>
              <span className="text-xs text-forest-200 mt-1 block">Cold Pressed Wood Ghani</span>
            </div>
            <div className="p-2">
              <span className="block font-serif text-xl sm:text-2xl font-bold text-amber-400">Zero Palm</span>
              <span className="text-xs text-forest-200 mt-1 block">Never Blended or Diluted</span>
            </div>
            <div className="p-2">
              <span className="block font-serif text-xl sm:text-2xl font-bold text-amber-400">Lab Certified</span>
              <span className="text-xs text-forest-200 mt-1 block">NABL Accredited Testing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Traditional Extraction Process */}
      <ExtractionProcess />

      {/* Why Choose Us & Comparison Table */}
      <WhyChooseUs />

      {/* Customer Testimonials */}
      <Testimonials />

      {/* Secondary Conversion Banner */}
      <section className="py-16 bg-forest-900 text-cream-50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6 relative z-10">
          <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-amber-400/30">
            Special Client Launch Offer
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to Taste the Difference of Authentic Wood-Pressed Oil?
          </h2>
          <p className="text-sm sm:text-base text-forest-200 max-w-2xl mx-auto leading-relaxed">
            Order today and get 10% instant discount with coupon code <strong className="text-amber-400 font-bold">PURE10</strong>. Free doorstep shipping across India on orders above ₹499.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => navigateTo('catalog')}
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm rounded-xl shadow-lg transition flex items-center space-x-2"
            >
              <span>Explore All Pure Oils</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('about')}
              className="px-6 py-3.5 bg-forest-800 hover:bg-forest-700 text-cream-100 font-semibold text-sm rounded-xl border border-forest-600 transition"
            >
              Read Our Heritage Story
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
