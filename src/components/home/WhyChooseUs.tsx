import React from 'react';
import { 
  Check, 
  X, 
  ShieldCheck, 
  Flame, 
  Droplet, 
  HeartHandshake, 
  Sparkles,
  Zap
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const comparisonData = [
    {
      feature: 'Extraction Temperature',
      refined: 'Heated to 200°C - 250°C, destroying natural antioxidants and vitamins.',
      oaktree: 'Cold-pressed below 42°C in Vaagai timber Ghani. 100% live nutrients intact.',
      oaktreeAdvantage: true
    },
    {
      feature: 'Chemical Solvents & Bleach',
      refined: 'Treated with petroleum-derived Hexane, caustic soda, and synthetic bleach.',
      oaktree: 'Zero chemicals. Triple-filtered through khadi cotton and gravity settling.',
      oaktreeAdvantage: true
    },
    {
      feature: 'Adulteration & Blending',
      refined: 'Frequently blended with cheap imported palm oil or argemone to cut costs.',
      oaktree: 'Single-origin certified 100% pure seed oil. Zero palm blending.',
      oaktreeAdvantage: true
    },
    {
      feature: 'Natural Aroma & Flavor',
      refined: 'Chemically deodorized; completely flat, artificial, and devoid of soul.',
      oaktree: 'Nostalgic, nutty, and rich fragrance reminiscent of heritage village mills.',
      oaktreeAdvantage: true
    },
    {
      feature: 'Cardiovascular Impact',
      refined: 'High trans-fats and free radicals that promote systemic inflammation.',
      oaktree: 'Dense in natural cardioprotective MUFA, PUFA, and Resveratrol.',
      oaktreeAdvantage: true
    }
  ];

  const pillars = [
    {
      icon: <Droplet className="w-6 h-6 text-amber-600" />,
      title: 'Vaagai Wood Churning',
      description: 'Extracted slowly in Albizia lebbeck (Vaagai) wood mortars that naturally absorb frictional heat.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: 'Lab Tested Every Batch',
      description: 'Rigorous NABL-accredited laboratory checks for fatty acid profile, moisture, and zero argemone.'
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-forest-700" />,
      title: 'Direct Farmer Partnerships',
      description: 'We source directly from native farming collectives in Saurashtra, Kerala, and Tamil Nadu at fair prices.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-500" />,
      title: 'Zero Chemical Refining',
      description: 'No neutralization, no acid washes, and no deodorizing. Pure liquid sunshine in every bottle.'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-cream-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-forest-700 bg-forest-100/80 px-3 py-1 rounded-full">
            The Purity Distinction
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950 mt-3">
            Why Conscious Families Choose OAK TREE Oil
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Most supermarket cooking oils undergo harsh industrial refining with petroleum solvents. Here is how authentic wood-pressed edible oil restores health to your kitchen.
          </p>
        </div>

        {/* 4 Brand Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx}
              className="bg-white p-6 rounded-2xl border border-cream-200/90 shadow-soft hover:shadow-premium transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-cream-100 flex items-center justify-center">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-forest-950">
                {pillar.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Table: Supermarket Refined vs OAK TREE Wood-Pressed */}
        <div className="bg-white rounded-3xl border border-cream-200 shadow-premium overflow-hidden">
          <div className="p-6 sm:p-8 bg-forest-900 text-cream-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">
                The Truth About What Goes Into Your Body
              </h3>
              <p className="text-xs text-forest-200 mt-1">
                Comparing industrial chemically-refined oil with OAK TREE traditional wood pressing.
              </p>
            </div>
            <span className="bg-amber-500 text-forest-950 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shrink-0">
              Health Comparison
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-cream-200 bg-cream-50/70 text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <th className="py-4 px-6 w-1/4">Criteria</th>
                  <th className="py-4 px-6 w-3/8 text-rose-900 bg-rose-50/50">
                    Industrial Refined Oils
                  </th>
                  <th className="py-4 px-6 w-3/8 text-forest-900 bg-forest-50/70">
                    OAK TREE Wood Pressed Oil
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200 text-xs sm:text-sm">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-cream-50/40 transition">
                    <td className="py-4 px-6 font-semibold text-slate-800">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-600 bg-rose-50/20">
                      <div className="flex items-start space-x-2">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{row.refined}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-800 bg-forest-50/30 font-medium">
                      <div className="flex items-start space-x-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.oaktree}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </section>
  );
};
