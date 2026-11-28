import React from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { 
  Sparkles, 
  ShieldCheck, 
  HeartHandshake, 
  Droplet, 
  CheckCircle2, 
  MapPin, 
  ArrowRight,
  Award
} from 'lucide-react';

export const AboutView: React.FC = () => {
  const { navigateTo } = useDatabase();

  return (
    <div className="bg-cream-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-forest-700 bg-forest-100/80 px-3.5 py-1 rounded-full border border-forest-200">
            Our Heritage & Roots
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950 leading-tight">
            Restoring the Lost Soul of Indian Cooking Oils
          </h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
            OAK TREE Oil was founded on a simple conviction: cooking oil should nourish the human body, not be an industrial byproduct stripped of its vitality.
          </p>
        </div>

        {/* Story Section with Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl border border-cream-200 p-8 sm:p-12 shadow-soft">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              The Wood Press Philosophy
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              Why We Chose Vaagai Timber
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Centuries ago, traditional Indian oil extraction was performed using mortar and pestles carved out of <em>Albizia lebbeck</em> (Vaagai) timber. Vaagai wood possesses unique thermal insulation qualities — it naturally absorbs the friction heat generated as seeds are crushed.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              When modern steel expellers and chemical solvent extraction plants replaced traditional Ghani mills, edible oil became an odorless, bleached liquid subjected to 200°C temperatures and petroleum-derived hexane. We set out to reverse this industrial compromise.
            </p>
            <div className="pt-2">
              <div className="flex items-center space-x-3 text-xs font-semibold text-forest-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero external heating • Friction temperature strictly &lt; 42°C</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-cream-200 bg-cream-100">
              <img
                src="https://images.unsplash.com/photo-1598449356475-b9f71db7d847?auto=format&fit=crop&w=1000&q=80"
                alt="Traditional Indian raw seeds and wooden churner"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Ethical Farmer Sourcing Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-forest-950">
              Single-Origin Farming Collectives
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Great oil begins with soil. We partner directly with family farms across native Indian agricultural belts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-3">
              <div className="flex items-center space-x-2 text-forest-800 font-bold text-xs">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Saurashtra, Gujarat</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900">Kathiawadi Peanuts</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rainfed, sun-drenched native groundnuts with high natural oil content and rich oleic acid profile, grown without chemical growth promoters.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-3">
              <div className="flex items-center space-x-2 text-forest-800 font-bold text-xs">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Malabar Coast, Kerala</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900">Organic Copra Coconuts</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hand-harvested from mature coastal coconut palms. Naturally sun-cured copra with zero sulfur treatment for pristine virgin coconut oil.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-3">
              <div className="flex items-center space-x-2 text-forest-800 font-bold text-xs">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Kangeyam, Tamil Nadu</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900">Black Sesame & Palm Jaggery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Traditional black sesame seeds churned with authentic organic Karupatti (palm jaggery) using historic Tamil Chekku customs.
              </p>
            </div>
          </div>
        </div>

        {/* Quality Commitments */}
        <div className="bg-forest-900 text-cream-50 rounded-3xl p-8 sm:p-12 border border-forest-800 space-y-6 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Our Transparent Promise
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            No Unsupported Claims. Just Verifiable Purity.
          </h2>
          <p className="text-xs sm:text-sm text-forest-200 max-w-2xl mx-auto leading-relaxed">
            We avoid making exaggerated medical claims. We simply deliver pure, unadulterated edible oils extracted through mechanical cold pressing without heat or chemicals. Every batch is sent to NABL-accredited labs for fatty acid testing.
          </p>
          <div className="pt-2">
            <button
              onClick={() => navigateTo('catalog')}
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg transition"
            >
              Taste the Purity — Shop Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
