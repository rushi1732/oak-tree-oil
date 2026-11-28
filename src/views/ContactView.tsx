import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  HelpCircle,
  Sparkles
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const { showToast } = useDatabase();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Order Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast('Please fill all mandatory contact fields.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Your message has been received! Our support team will respond within 24 hours.', 'success');
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: 'Order Inquiry',
      message: ''
    });
  };

  const faqs = [
    {
      q: 'What is the difference between Wood Pressed (Mara Chekku) and normal Cold Pressed?',
      a: 'Many commercial "cold pressed" oils use high-speed metal screw expellers where friction pushes the temperature above 80°C. In contrast, authentic Mara Chekku uses a traditional Vaagai wood mortar rotating at an ultra-slow 14 RPM. Wood naturally absorbs heat, ensuring the oil never crosses 42°C, keeping fragile antioxidants, vitamins, and natural aroma completely intact.'
    },
    {
      q: 'Why is there a slight natural sediment at the bottom of my oil bottle?',
      a: 'Sediment is the hallmark of genuine unrefined oil! We do not use chemical clarification or high-pressure micro-filtration that strips flavor and natural phytosterols. We let our oils settle naturally by gravity for 72 hours and filter through khadi cotton. The microscopic seed particles at the bottom are completely safe, natural, and nutrient-dense.'
    },
    {
      q: 'Can I use Cold Pressed Groundnut Oil for deep frying?',
      a: 'Absolutely! Our Wood Pressed Groundnut Oil has an exceptionally high smoke point of 232°C (450°F). It is the premier choice for traditional Indian deep frying (pakoras, puris, vadas) as it does not burn or oxidize easily, while absorbing far less oil into the food than refined alternatives.'
    },
    {
      q: 'Why does pure coconut oil solidify in winter or cool temperatures?',
      a: 'Pure extra virgin coconut oil contains over 90% medium-chain saturated fatty acids, with a natural melting point of approximately 24°C (76°F). Below this temperature, it turns into a snow-white solid. This physical solidification is proof of absolute 100% purity with zero liquid mineral oil or palm blending.'
    },
    {
      q: 'What is the shelf life of OAK TREE cold pressed oils?',
      a: 'Because our oils are packed with natural Vitamin E (a potent natural antioxidant) and packaged in dark UV-resistant containers, they stay fresh for 12 months from the date of extraction when stored in a cool, dry pantry away from direct sunlight.'
    }
  ];

  return (
    <div className="bg-cream-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-forest-700 bg-forest-100/80 px-3.5 py-1 rounded-full border border-forest-200">
            Get In Touch
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Contact OAK TREE Oil & Mill
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Have questions about traditional extraction, bulk restaurant orders, or your recent shipment? We are here to assist.
          </p>
        </div>

        {/* Contact Form & Mill Info Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-cream-200 shadow-soft">
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-1">
              Send us a Message
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Fill out the form below and our team will get back to you shortly.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-emerald-900">Message Delivered!</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Thank you for reaching out to OAK TREE Oil. We have logged your query and our team will contact you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-forest-800 font-bold underline pt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full px-3.5 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ramesh@example.com"
                      className="w-full px-3.5 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white font-medium"
                    >
                      <option value="Order Inquiry">Order & Delivery Inquiry</option>
                      <option value="Product Question">Oil Variety / Usage Question</option>
                      <option value="Bulk Order">Bulk Family Tin / Corporate Order</option>
                      <option value="Feedback">Customer Experience Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we assist you with our wood-pressed oils?"
                    className="w-full px-3.5 py-2.5 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-forest-800 hover:bg-forest-900 text-cream-50 font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}

          </div>

          {/* Right Column: Mill Details & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-200 shadow-soft space-y-5">
              <h3 className="font-serif text-lg font-bold text-slate-900">
                Experience Center & Traditional Mill
              </h3>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Mill Location:</strong>
                    <span>Survey No. 42, Traditional Oil Mills Estate, Pune-Bangalore National Highway, Maharashtra - 415004, India</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Direct Mill Support:</strong>
                    <span>+91 98765 43210 / +91 98201 99887</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Inquiry Email:</strong>
                    <span>support@oaktreeoil.com / orders@oaktreeoil.com</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Working Hours:</strong>
                    <span>Monday - Saturday: 8:00 AM - 7:00 PM IST</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Chat Trigger */}
              <div className="pt-2">
                <a
                  href="https://wa.me/919876543210?text=Hi%20OAK%20TREE%20Oil,%20I%20would%20like%20to%20know%20more%20about%20your%20wood-pressed%20oils."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs rounded-xl shadow transition flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat with Us on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Simulated Google Maps Location Card */}
            <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-soft">
              <div className="p-4 bg-forest-900 text-cream-50 flex items-center justify-between">
                <span className="text-xs font-bold flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Mill Coordinates & Route Map</span>
                </span>
                <span className="text-[10px] bg-forest-800 px-2 py-0.5 rounded text-amber-300">
                  Open for Tours
                </span>
              </div>
              <div className="relative aspect-[16/9] bg-cream-200 flex items-center justify-center text-center p-6">
                {/* Styled Map Graphic Placeholder */}
                <div className="space-y-2">
                  <div className="w-10 h-10 mx-auto rounded-full bg-forest-800 text-amber-400 flex items-center justify-center shadow-lg">
                    <MapPin className="w-5 h-5 animate-bounce" />
                  </div>
                  <p className="text-xs font-bold text-slate-800">
                    OAK TREE Traditional Oil Mills
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Pune-Bangalore National Highway, Maharashtra
                  </p>
                  <span className="inline-block text-[10px] text-forest-800 bg-white px-2.5 py-1 rounded-full border border-cream-300 font-semibold">
                    📍 Google Maps Location Verified
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* FAQ Accordion Section */}
        <div className="bg-white rounded-3xl border border-cream-200 p-8 sm:p-12 shadow-soft space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Clear Answers
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              Frequently Asked Questions About Pure Oils
            </h2>
          </div>

          <div className="max-w-3xl mx-auto divide-y divide-cream-200">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-bold text-slate-900 hover:text-forest-800 transition py-1"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-forest-700 shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed animate-in fade-in duration-200">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
