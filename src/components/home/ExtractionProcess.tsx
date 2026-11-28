import React, { useState } from 'react';
import { 
  Sun, 
  Settings, 
  Filter, 
  PackageCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const ExtractionProcess: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Hand-Grading & Sun Drying',
      subtitle: 'Solar curing in organic courtyards',
      description: 'We source single-origin, non-GMO crop directly from certified Indian farms. Seeds are triple-sieved to remove foreign matter and sun-dried for 48 hours to achieve optimum 6% natural seed moisture.',
      image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?auto=format&fit=crop&w=800&q=80',
      specs: ['Moisture controlled to &lt; 6%', 'Zero synthetic drying heat', 'Hand-graded native varieties']
    },
    {
      number: '02',
      title: 'Vaagai Timber Mortar Churning',
      subtitle: 'Slow 14 RPM mechanical pressing',
      description: 'Seeds are introduced into our handcrafted Albizia lebbeck (Vaagai wood) Mara Chekku. The heavy wooden pestle gently crushes the seeds. Wood absorbs frictional heat, keeping the temperature below 42°C throughout.',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
      specs: ['14 RPM rotation speed', 'Vaagai timber absorbs heat', 'Zero hexane or solvents']
    },
    {
      number: '03',
      title: 'Natural Palm Jaggery Infusion',
      subtitle: 'Traditional Ayurvedic balancing',
      description: 'For our sesame (gingelly) oil, pure organic palm jaggery (Karupatti) is added during churning in accordance with traditional Ayurvedic Chekku methods. This curbs bitterness and infuses natural iron and trace minerals.',
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
      specs: ['Organic Karupatti jaggery', 'Ayurvedic temperature balancing', 'Mellow, rich finish']
    },
    {
      number: '04',
      title: '72-Hour Gravity Sedimentation',
      subtitle: 'Zero centrifugation or artificial clarification',
      description: 'Freshly pressed oil rests peacefully in food-grade stainless steel settling tanks for 72 hours. Heavier microscopic seed sediments sink naturally to the bottom by gravity, leaving pristine golden nectar on top.',
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
      specs: ['72 hours peaceful settling', 'Khadi cotton filtration', 'Zero chemical flocculants']
    },
    {
      number: '05',
      title: 'Oxidation-Safe Bottling',
      subtitle: 'Preserving freshness to your doorstep',
      description: 'Filtered oil is bottled into reusable dark glass bottles and food-grade tin containers that block harmful UV light and prevent photo-oxidation, preserving freshness and shelf stability for 12 months.',
      image: 'https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=800&q=80',
      specs: ['UV-resistant containers', 'Air-tight tamper seal', 'Batch traceable QR code']
    }
  ];

  return (
    <section id="process" className="py-20 bg-forest-950 text-cream-100 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-forest-800/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 bg-forest-900 border border-forest-800 px-3 py-1 rounded-full">
            Heritage Craftsmanship
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream-50 mt-3">
            The Traditional 5-Step Extraction Process
          </h2>
          <p className="text-sm text-forest-200 mt-2">
            Click each step to discover how our heritage wood press preserves every drop of pure nutrition.
          </p>
        </div>

        {/* Step Indicator Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-10">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activeStep === idx
                  ? 'bg-forest-800 border-amber-500 shadow-md text-cream-50'
                  : 'bg-forest-900/60 border-forest-800/80 text-forest-300 hover:bg-forest-800/50'
              }`}
            >
              <span className={`block text-xs font-bold ${activeStep === idx ? 'text-amber-400' : 'text-forest-400'}`}>
                STEP {step.number}
              </span>
              <span className="block text-xs font-semibold mt-1 truncate">
                {step.title.split('&')[0]}
              </span>
            </button>
          ))}
        </div>

        {/* Active Step Feature Box */}
        <div className="bg-forest-900/90 rounded-3xl border border-forest-800 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Step Description */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <span>Step {steps[activeStep].number} of 05</span>
                <span>•</span>
                <span>{steps[activeStep].subtitle}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream-50">
                {steps[activeStep].title}
              </h3>

              <p className="text-sm sm:text-base text-forest-200 leading-relaxed">
                {steps[activeStep].description}
              </p>

              <div className="pt-4 border-t border-forest-800 space-y-2">
                <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Quality Standards for this step:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-cream-100">
                  {steps[activeStep].specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center space-x-2 bg-forest-950/60 p-2 rounded-lg border border-forest-800">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span dangerouslySetInnerHTML={{ __html: spec }} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center space-x-3">
                <button
                  onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                  className="px-4 py-2 bg-forest-800 hover:bg-forest-700 text-cream-100 text-xs rounded-lg transition"
                >
                  Previous Step
                </button>
                <button
                  onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-900 font-semibold text-xs rounded-lg transition flex items-center space-x-1"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* Step Image */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border-2 border-forest-700 shadow-xl bg-forest-950">
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
