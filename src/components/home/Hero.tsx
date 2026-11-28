import React from 'react';
import { useDatabase } from '../../context/DatabaseContext';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Droplets, 
  Award, 
  Heart,
  Flame,
  CheckCircle2
} from 'lucide-react';

export const Hero: React.FC = () => {
  const { navigateTo } = useDatabase();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream-100/80 via-cream-50 to-cream-50 pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Decorative Rings & Glow */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-forest-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Editorial Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Trust Pill */}
            <div className="inline-flex items-center space-x-2 bg-forest-100/80 border border-forest-300/80 px-3.5 py-1.5 rounded-full text-forest-900 text-xs font-semibold tracking-wide shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
              <span>Authentic Mara Chekku • 100% Wood Pressed</span>
              <span className="text-forest-400">|</span>
              <span className="text-amber-800 font-bold">Unheated &lt; 42°C</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest-950 tracking-tight leading-[1.12]">
              Pure Goodness. <br />
              <span className="text-forest-800 italic font-normal">Naturally</span> Extracted.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-700 max-w-xl leading-relaxed font-normal">
              Experience the purity of traditionally extracted oils. Slowly cold-pressed in natural Vaagai timber churners without chemicals, heat, or hexane. Retaining vital nutrients and authentic culinary aroma.
            </p>

            {/* Key Value Checks */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-medium text-forest-900">
              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm p-2.5 rounded-lg border border-cream-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Chemicals</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm p-2.5 rounded-lg border border-cream-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Single-Origin Seeds</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm p-2.5 rounded-lg border border-cream-200 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Lab Tested Purity</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => navigateTo('catalog')}
                className="px-7 py-3.5 bg-forest-800 hover:bg-forest-900 text-cream-50 font-semibold text-sm sm:text-base rounded-xl shadow-premium hover:shadow-elevated transition-all flex items-center space-x-2 group"
              >
                <span>Shop Pure Oils</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('process');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-white hover:bg-cream-100 text-forest-900 font-semibold text-sm sm:text-base rounded-xl border border-cream-300 shadow-sm transition-all flex items-center space-x-2"
              >
                <span>Explore Extraction Process</span>
              </button>
            </div>

            {/* Social Proof Stats */}
            <div className="pt-6 border-t border-cream-200/90 flex items-center space-x-8 text-xs text-slate-600">
              <div>
                <span className="block font-bold text-lg text-forest-900">4.9 / 5</span>
                <span>Verified Buyer Rating</span>
              </div>
              <div className="h-8 w-px bg-cream-300" />
              <div>
                <span className="block font-bold text-lg text-forest-900">12,500+</span>
                <span>Families Switched</span>
              </div>
              <div className="h-8 w-px bg-cream-300" />
              <div>
                <span className="block font-bold text-lg text-forest-900">0%</span>
                <span>Refining or Bleaching</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Lifestyle Showcase Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-cream-200">
                <img
                  src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=85"
                  alt="Pure cold pressed golden oil bottle and natural seeds"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                
                {/* Floating caption on hero photo */}
                <div className="absolute bottom-6 left-6 right-6 text-cream-50">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 bg-forest-900/80 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    Master Crafted Batch #842
                  </span>
                  <h3 className="font-serif text-xl font-bold mt-2 leading-snug">
                    Cold Pressed Groundnut Oil
                  </h3>
                  <p className="text-xs text-cream-200 mt-1">
                    Pressed from hand-graded Saurashtra Kathiawadi peanuts.
                  </p>
                </div>
              </div>

              {/* Floating Badge 1: Wood Churner Heritage */}
              <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-elevated border border-cream-200 max-w-[190px] animate-bounce-slow">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-forest-950">Vaagai Timber</p>
                    <p className="text-[10px] text-slate-500">Natural wood press</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2: Temperature Assurance */}
              <div className="absolute -bottom-5 -right-4 bg-forest-900 text-cream-50 p-3.5 rounded-2xl shadow-elevated border border-forest-700 max-w-[210px]">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 text-forest-950 flex items-center justify-center shrink-0 font-bold text-xs">
                    42°
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-amber-300">Cold Pressed Purity</p>
                    <p className="text-[10px] text-forest-200">Nutrients never damaged</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
