import React from 'react';
import { INITIAL_REVIEWS } from '../../data/initialData';
import { Star, CheckCircle, Quote, MapPin } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-cream-50 border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-forest-700 bg-forest-100/80 px-3 py-1 rounded-full">
            Real Kitchen Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950 mt-3">
            Cherished by Families Across India
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Read how switching to pure wood pressed oils has transformed everyday home cooking and digestion.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft hover:shadow-premium transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-cream-300" />
                </div>

                {/* Review Title */}
                <h4 className="font-serif font-bold text-slate-900 text-sm">
                  "{review.title}"
                </h4>

                {/* Review Body */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {review.comment}
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 mt-4 border-t border-cream-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{review.author}</p>
                    <p className="text-[11px] text-slate-500 flex items-center mt-0.5">
                      <MapPin className="w-3 h-3 mr-1 text-forest-600" />
                      {review.location}
                    </p>
                  </div>
                  {review.verifiedPurchase && (
                    <span className="inline-flex items-center text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded" title="Verified Customer">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-forest-700 font-medium mt-2 bg-cream-50 p-1 rounded text-center truncate">
                  Used: {review.productName}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
