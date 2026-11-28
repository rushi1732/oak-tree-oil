import { Product, User, Order, Review } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'oak-groundnut-01',
    name: 'Cold Pressed Groundnut Oil (Wood Pressed)',
    tagline: 'Extracted from native Saurashtra peanuts in traditional Vaagai wood churners.',
    category: 'Groundnut Oil',
    description: '100% pure, unrefined wood-pressed groundnut (peanut) oil. Golden hue, nutty aroma, and high smoke point ideal for daily Indian cooking and deep frying.',
    fullDescription: 'Our signature Groundnut Oil is extracted through slow mechanical pressing of hand-sorted Kathiawadi peanuts inside traditional Vaagai wood churners (Mara Chekku) running below 14 RPM. The temperature never exceeds 42°C, ensuring vital phytosterols, resveratrol, and natural Vitamin E remain completely uncompromised. Completely unbleached and unrefined, this oil brings back the nostalgic aroma of authentic village cooking.',
    traditionalMethod: 'Cold-pressed at 14 RPM in natural Vaagai timber ghani without external heating, triple-filtered through pure khadi cotton.',
    smokePoint: '232°C (450°F) - High smoke point, ideal for all Indian deep frying, sautéing, and curries',
    aroma: 'Rich, comforting freshly roasted peanut aroma',
    origin: 'Junagadh & Rajkot, Saurashtra, Gujarat',
    bestFor: ['Daily Sabzi & Dal Tadka', 'Pakoras & Deep Frying', 'Gujarati & Maharashtrian Cooking', 'Crispy Dosas'],
    healthHighlights: [
      'Zero cholesterol and zero trans fats',
      'Rich in cardioprotective Resveratrol & MUFA',
      'Natural Vitamin E antioxidant powerhouse',
      'Non-GMO, chemical-free and unbleached'
    ],
    nutrition: {
      energy: '884 kcal',
      totalFat: '100g',
      mufa: '46.2g',
      pufa: '32.0g',
      sfa: '16.8g',
      vitaminE: '15.7mg',
      cholesterol: '0mg'
    },
    // High quality aesthetic food oil photo
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [
      { size: '500ml', price: 210, originalPrice: 245, stock: 45, sku: 'OAK-GND-500' },
      { size: '1L', price: 395, originalPrice: 460, stock: 80, sku: 'OAK-GND-1000' },
      { size: '5L', price: 1890, originalPrice: 2200, stock: 25, sku: 'OAK-GND-5000' }
    ],
    rating: 4.9,
    reviewCount: 342,
    isFeatured: true,
    isBestSeller: true,
    inStock: true
  },
  {
    id: 'oak-coconut-02',
    name: 'Extra Virgin Cold Pressed Coconut Oil',
    tagline: 'Raw, unheated virgin oil pressed from mature Malabar copra.',
    category: 'Coconut Oil',
    description: 'Extracted from farm-fresh mature coconuts. Crystal clear when liquid, snow-white solid below 24°C, boasting luscious raw coconut aroma and high Lauric acid.',
    fullDescription: 'Crafted from sun-dried, sulfur-free sulfurless copra harvested from organic coastal groves in Kerala. Our slow stone-wood extraction preserves 52% medium-chain triglycerides (MCTs) and Lauric Acid. Multipurpose purity: wonderful for authentic Kerala curries, bulletproof morning coffee, baby massage, and hair oiling rituals.',
    traditionalMethod: 'Stone & Vaagai wood churned, non-fermented, cold pressed at ambient temperature, gravity settled for 72 hours.',
    smokePoint: '177°C (350°F) - Moderate heat, excellent for coastal curries, shallow frying, and raw consumption',
    aroma: 'Subtle, sweet, fresh tender coconut fragrance',
    origin: 'Kozhikode & Kasaragod, Kerala',
    bestFor: ['Kerala Avial & Fish Curries', 'Morning Oil Pulling', 'Hair & Scalp Nourishment', 'Bulletproof Coffee & Baking'],
    healthHighlights: [
      '50%+ Lauric Acid for cellular immunity',
      'Instant energy from naturally occurring MCTs',
      'Zero heat, zero hexane, food-grade raw purity',
      'Natural antimicrobial & soothing properties'
    ],
    nutrition: {
      energy: '862 kcal',
      totalFat: '100g',
      mufa: '6.4g',
      pufa: '1.8g',
      sfa: '91.8g',
      vitaminE: '0.1mg',
      cholesterol: '0mg'
    },
    image: 'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&w=800&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [
      { size: '500ml', price: 260, originalPrice: 310, stock: 50, sku: 'OAK-COC-500' },
      { size: '1L', price: 490, originalPrice: 580, stock: 65, sku: 'OAK-COC-1000' },
      { size: '5L', price: 2350, originalPrice: 2750, stock: 18, sku: 'OAK-COC-5000' }
    ],
    rating: 4.8,
    reviewCount: 289,
    isFeatured: true,
    isBestSeller: true,
    inStock: true
  },
  {
    id: 'oak-sesame-03',
    name: 'Traditional Wood Pressed Sesame (Gingelly) Oil',
    tagline: 'Pressed with organic natural palm jaggery in heritage Chekku.',
    category: 'Sesame Oil',
    description: 'Deep amber, nutty and aromatic. Churned with traditional palm jaggery to curb natural seed bitterness and enrich with micronutrients. The soul of South Indian cuisine.',
    fullDescription: 'Celebrated in Charaka Samhita as the queen of edible oils, our Gingelly oil is extracted from native black sesame seeds harvested in Tamil Nadu. Following centuries-old Tamil Chekku customs, natural organic palm jaggery (Karupatti) is combined in small ratios during wood churning to mellow bitterness and add therapeutic minerals.',
    traditionalMethod: 'Heritage stone mortar & Vaagai pestle (Mara Chekku) with organic palm jaggery, zero artificial heating.',
    smokePoint: '210°C (410°F) - Moderate-to-high, great for seasoning, pickles, and idli podi pairing',
    aroma: 'Deep, earthy, intoxicating roasted sesame aroma',
    origin: 'Kangeyam & Erode, Tamil Nadu',
    bestFor: ['Idli / Dosa Milagai Podi Dip', 'Authentic Sambar & Rasam Tadka', 'South Indian Pickles (Aavakaaya)', 'Ayurvedic Abhyanga Massage'],
    healthHighlights: [
      'Potent Sesamol and Sesamolin antioxidants',
      'Rich in Calcium, Zinc & Magnesium minerals',
      'Aids healthy blood pressure regulation',
      'Deeply nourishing for joints & bone density'
    ],
    nutrition: {
      energy: '884 kcal',
      totalFat: '100g',
      mufa: '39.7g',
      pufa: '41.7g',
      sfa: '14.2g',
      vitaminE: '1.4mg',
      cholesterol: '0mg'
    },
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [
      { size: '500ml', price: 275, originalPrice: 320, stock: 40, sku: 'OAK-SES-500' },
      { size: '1L', price: 520, originalPrice: 610, stock: 55, sku: 'OAK-SES-1000' },
      { size: '5L', price: 2480, originalPrice: 2900, stock: 12, sku: 'OAK-SES-5000' }
    ],
    rating: 4.9,
    reviewCount: 215,
    isFeatured: true,
    isBestSeller: false,
    inStock: true
  },
  {
    id: 'oak-sunflower-04',
    name: 'Cold Pressed Sunflower Oil (Raw & Unrefined)',
    tagline: 'Light, golden, and heart-friendly oil pressed from non-hybrid sunflower seeds.',
    category: 'Sunflower Oil',
    description: 'A light, golden culinary oil that respects the natural flavors of delicate dishes. Rich in polyunsaturated fatty acids and natural Vitamin E.',
    fullDescription: 'Unlike solvent-extracted commercial sunflower oils stripped of all nutrients through chemical bleaching and deodorizing at 200°C, OAK TREE Sunflower Oil is cold-pressed gently without any chemical intervention. Its delicate golden tint and subtle floral-nutty flavor make it the cleanest choice for everyday multi-cuisine cooking.',
    traditionalMethod: 'Gentle screw expeller cold pressing with water-jacketed cooling, mechanical cloth filtration.',
    smokePoint: '225°C (437°F) - High smoke point, versatile for all everyday cooking styles',
    aroma: 'Subtle, gentle, clean natural seed aroma',
    origin: 'Belgaum & Bagalkot, Karnataka',
    bestFor: ['Baking & Sautéing', 'Mild Continental Dishes', 'Daily Roti & Paratha Brushing', 'Light Salad Vinaigrettes'],
    healthHighlights: [
      'Extremely high in natural Alpha-Tocopherol (Vitamin E)',
      'Clean light texture, easy digestion',
      'Promotes radiant skin health',
      'Zero synthetic anti-foaming agents'
    ],
    nutrition: {
      energy: '884 kcal',
      totalFat: '100g',
      mufa: '19.5g',
      pufa: '65.7g',
      sfa: '10.3g',
      vitaminE: '41.1mg',
      cholesterol: '0mg'
    },
    image: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=800&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [
      { size: '500ml', price: 195, originalPrice: 230, stock: 35, sku: 'OAK-SUN-500' },
      { size: '1L', price: 370, originalPrice: 430, stock: 70, sku: 'OAK-SUN-1000' },
      { size: '5L', price: 1780, originalPrice: 2050, stock: 20, sku: 'OAK-SUN-5000' }
    ],
    rating: 4.7,
    reviewCount: 178,
    isFeatured: true,
    isBestSeller: false,
    inStock: true
  },
  {
    id: 'oak-mustard-05',
    name: 'Kachi Ghani Cold Pressed Mustard Oil',
    tagline: 'Pungent, authentic, traditional wooden Kolhu pressed black mustard oil.',
    category: 'Mustard Oil',
    description: 'Unapologetically bold and sharp. Cold-pressed from select Rajasthan small black mustard seeds (Kachi Ghani) with an authentic natural pungency that elevates North and Eastern Indian culinary classics.',
    fullDescription: 'Our Kachi Ghani Mustard Oil is pressed at room temperature using traditional slow wooden pestles. The natural Sinigrin glycoside is fully preserved, delivering the distinct tear-inducing pungency and antimicrobial properties essential for heritage Punjabi curries, Bengali fish preparations, and heirloom pickles.',
    traditionalMethod: 'Slow cold processing in natural wooden kolhu at < 40°C, zero heating, unfiltered sediment settlement.',
    smokePoint: '250°C (482°F) - Ultra-high smoke point, perfect for high heat smoking and frying',
    aroma: 'Sharp, fiery, authentic natural pungent kick (Jhaanjh)',
    origin: 'Alwar & Bharatpur, Rajasthan',
    bestFor: ['Bengali Shorshe Ilish & Machher Jhol', 'Punjabi Sarson ka Saag & Tadka', 'Mango & Chilli Pickling', 'Winter Chest Massage'],
    healthHighlights: [
      'Natural antibacterial and antifungal properties',
      'Optimal 1:1.2 Omega-3 to Omega-6 balance',
      'Stimulates digestion and circulation',
      '100% Argemone Mexicana free certified'
    ],
    nutrition: {
      energy: '884 kcal',
      totalFat: '100g',
      mufa: '60.0g',
      pufa: '21.0g',
      sfa: '12.0g',
      vitaminE: '34.0mg',
      cholesterol: '0mg'
    },
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [
      { size: '500ml', price: 185, originalPrice: 220, stock: 55, sku: 'OAK-MUS-500' },
      { size: '1L', price: 345, originalPrice: 410, stock: 90, sku: 'OAK-MUS-1000' },
      { size: '5L', price: 1650, originalPrice: 1950, stock: 30, sku: 'OAK-MUS-5000' }
    ],
    rating: 4.9,
    reviewCount: 310,
    isFeatured: false,
    isBestSeller: true,
    inStock: true
  },
  {
    id: 'oak-safflower-06',
    name: 'Cold Pressed Safflower (Kardi) Oil',
    tagline: 'Traditional heart-tonic oil wood-pressed from organic Kusum seeds.',
    category: 'Specialty Oils',
    description: 'Golden yellow oil pressed from organic safflower seeds. Known in Ayurveda for light texture, cardiovascular wellness, and high smoke point.',
    fullDescription: 'Extracted slowly from indigenous safflower (Kusum / Kardi) seeds cultivated in the rainfed plains of Maharashtra. Naturally packed with Linoleic acid and plant sterols, this heritage oil is celebrated for light feel in cooking, leaving zero greasy aftertaste.',
    traditionalMethod: 'Traditional Mara Chekku cold press, decanted naturally without centrifugation.',
    smokePoint: '232°C (450°F) - Excellent for daily light cooking and crisp snacks',
    aroma: 'Subtle, earthy, pleasant nutty profile',
    origin: 'Solapur & Osmanabad, Maharashtra',
    bestFor: ['Light Healthy Everyday Cooking', 'Crisp Snacks (Chivda, Farsan)', 'Salad Dressings', 'Weight-conscious Meal Prep'],
    healthHighlights: [
      'High in polyunsaturated linoleic acid',
      'Assists in healthy lipid profiles',
      'Light digestive load',
      'Raw, unrefined & unbleached'
    ],
    nutrition: {
      energy: '884 kcal',
      totalFat: '100g',
      mufa: '14.4g',
      pufa: '74.6g',
      sfa: '6.2g',
      vitaminE: '34.1mg',
      cholesterol: '0mg'
    },
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [
      { size: '500ml', price: 240, originalPrice: 285, stock: 25, sku: 'OAK-SAF-500' },
      { size: '1L', price: 450, originalPrice: 530, stock: 40, sku: 'OAK-SAF-1000' },
      { size: '5L', price: 2150, originalPrice: 2550, stock: 15, sku: 'OAK-SAF-5000' }
    ],
    rating: 4.8,
    reviewCount: 94,
    isFeatured: false,
    isBestSeller: false,
    inStock: true
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'user-001',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98201 45678',
    role: 'customer',
    isVerified: true,
    joinedDate: '15 Jan 2026',
    addresses: [
      {
        id: 'addr-01',
        fullName: 'Priya Sharma',
        phone: '+91 98201 45678',
        street: 'Flat 402, Green Meadows, Baner Road',
        landmark: 'Opposite Westend Mall',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411045',
        isDefault: true
      },
      {
        id: 'addr-02',
        fullName: 'Priya Sharma (Parents)',
        phone: '+91 98201 45678',
        street: 'B-12, Vasant Vihar, Sector 4',
        landmark: 'Near D-Park',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110057',
        isDefault: false
      }
    ]
  },
  {
    id: 'user-002',
    name: 'Rajesh Patel',
    email: 'rajesh.patel@example.com',
    phone: '+91 94260 88219',
    role: 'customer',
    isVerified: true,
    joinedDate: '02 Feb 2026',
    addresses: [
      {
        id: 'addr-03',
        fullName: 'Rajesh Patel',
        phone: '+91 94260 88219',
        street: '14, Shivalik Villa, Bodakdev',
        landmark: 'Near Judges Bungalows',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380054',
        isDefault: true
      }
    ]
  },
  {
    id: 'admin-001',
    name: 'Vikramaditya Rao',
    email: 'admin@oaktreeoil.com',
    phone: '+91 98800 12345',
    role: 'admin',
    isVerified: true,
    joinedDate: '01 Jan 2026',
    addresses: []
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'OAK-89412',
    customerId: 'user-001',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@example.com',
    customerPhone: '+91 98201 45678',
    items: [
      {
        productId: 'oak-groundnut-01',
        name: 'Cold Pressed Groundnut Oil (Wood Pressed)',
        size: '5L',
        quantity: 1,
        unitPrice: 1890,
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80'
      },
      {
        productId: 'oak-sesame-03',
        name: 'Traditional Wood Pressed Sesame (Gingelly) Oil',
        size: '1L',
        quantity: 1,
        unitPrice: 520,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80'
      }
    ],
    subtotal: 2410,
    discount: 241,
    couponCode: 'PURE10',
    shippingFee: 0,
    total: 2169,
    shippingAddress: {
      id: 'addr-01',
      fullName: 'Priya Sharma',
      phone: '+91 98201 45678',
      street: 'Flat 402, Green Meadows, Baner Road',
      landmark: 'Opposite Westend Mall',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411045',
      isDefault: true
    },
    paymentMethod: 'upi',
    paymentStatus: 'Paid',
    status: 'Delivered',
    createdAt: '2026-11-20T10:30:00Z',
    estimatedDelivery: '2026-11-23',
    trackingNumber: 'DTDC-OAK-99214',
    notes: 'Please leave with society security if not home.'
  },
  {
    id: 'OAK-91204',
    customerId: 'user-001',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@example.com',
    customerPhone: '+91 98201 45678',
    items: [
      {
        productId: 'oak-coconut-02',
        name: 'Extra Virgin Cold Pressed Coconut Oil',
        size: '1L',
        quantity: 2,
        unitPrice: 490,
        image: 'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&w=400&q=80'
      }
    ],
    subtotal: 980,
    discount: 0,
    shippingFee: 0,
    total: 980,
    shippingAddress: {
      id: 'addr-01',
      fullName: 'Priya Sharma',
      phone: '+91 98201 45678',
      street: 'Flat 402, Green Meadows, Baner Road',
      landmark: 'Opposite Westend Mall',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411045',
      isDefault: true
    },
    paymentMethod: 'card',
    paymentStatus: 'Paid',
    status: 'Shipped',
    createdAt: '2026-11-26T14:15:00Z',
    estimatedDelivery: '2026-11-29',
    trackingNumber: 'BLUEDART-882103'
  },
  {
    id: 'OAK-92850',
    customerId: 'user-002',
    customerName: 'Rajesh Patel',
    customerEmail: 'rajesh.patel@example.com',
    customerPhone: '+91 94260 88219',
    items: [
      {
        productId: 'oak-groundnut-01',
        name: 'Cold Pressed Groundnut Oil (Wood Pressed)',
        size: '5L',
        quantity: 2,
        unitPrice: 1890,
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80'
      },
      {
        productId: 'oak-mustard-05',
        name: 'Kachi Ghani Cold Pressed Mustard Oil',
        size: '1L',
        quantity: 1,
        unitPrice: 345,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80'
      }
    ],
    subtotal: 4125,
    discount: 412,
    couponCode: 'PURE10',
    shippingFee: 0,
    total: 3713,
    shippingAddress: {
      id: 'addr-03',
      fullName: 'Rajesh Patel',
      phone: '+91 94260 88219',
      street: '14, Shivalik Villa, Bodakdev',
      landmark: 'Near Judges Bungalows',
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '380054',
      isDefault: true
    },
    paymentMethod: 'cod',
    paymentStatus: 'Pending',
    status: 'Processing',
    createdAt: '2026-11-27T09:45:00Z',
    estimatedDelivery: '2026-12-01',
    trackingNumber: 'DELHIVERY-773821'
  },
  {
    id: 'OAK-93118',
    customerId: 'user-003',
    customerName: 'Ananya Iyer',
    customerEmail: 'ananya.iyer@example.com',
    customerPhone: '+91 97401 22345',
    items: [
      {
        productId: 'oak-sesame-03',
        name: 'Traditional Wood Pressed Sesame (Gingelly) Oil',
        size: '500ml',
        quantity: 2,
        unitPrice: 275,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80'
      }
    ],
    subtotal: 550,
    discount: 0,
    shippingFee: 60,
    total: 610,
    shippingAddress: {
      id: 'addr-04',
      fullName: 'Ananya Iyer',
      phone: '+91 97401 22345',
      street: 'Flat 101, Palm Court, Malleshwaram 8th Cross',
      landmark: 'Near Canara Bank',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560003',
      isDefault: true
    },
    paymentMethod: 'upi',
    paymentStatus: 'Paid',
    status: 'Confirmed',
    createdAt: '2026-11-28T08:12:00Z',
    estimatedDelivery: '2026-12-02',
    trackingNumber: 'SPEEDPOST-IN-8891'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-01',
    productId: 'oak-groundnut-01',
    author: 'Meenakshi Sundaram',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    title: 'Nostalgic aroma of grandmother’s kitchen',
    comment: 'The groundnut oil aroma while tempering mustard seeds filled my entire kitchen. You can immediately feel the difference between commercial refined oils and this wood pressed oil. Food is so much lighter on the stomach.',
    date: '18 Nov 2026',
    verifiedPurchase: true,
    productName: 'Cold Pressed Groundnut Oil'
  },
  {
    id: 'rev-02',
    productId: 'oak-coconut-02',
    author: 'Dr. Arvind Nambiar',
    location: 'Kochi, Kerala',
    rating: 5,
    title: 'Pure virgin coconut oil, zero rancidity',
    comment: 'As a physician and health conscious cook, I appreciate the transparency of OAK TREE Oil. The coconut oil is pristine, cold settled, and has that authentic subtle sweet copra smell. Perfect for our traditional Avial.',
    date: '12 Nov 2026',
    verifiedPurchase: true,
    productName: 'Extra Virgin Coconut Oil'
  },
  {
    id: 'rev-03',
    productId: 'oak-mustard-05',
    author: 'Sunita Mukherjee',
    location: 'Kolkata, West Bengal',
    rating: 5,
    title: 'The true Jhaanjh of authentic Kachi Ghani',
    comment: 'Finally found mustard oil with the genuine pungent kick needed for authentic Shorshe Ilish! No added chemicals or palm blending. The color is deep golden amber and fresh.',
    date: '04 Nov 2026',
    verifiedPurchase: true,
    productName: 'Kachi Ghani Mustard Oil'
  },
  {
    id: 'rev-04',
    productId: 'oak-sesame-03',
    author: 'Karthik Ramanathan',
    location: 'Bengaluru, Karnataka',
    rating: 5,
    title: 'The palm jaggery blend makes all the difference',
    comment: 'Traditional Chekku sesame oil with palm jaggery is nearly impossible to find in city supermarkets. Mixed with gun powder (idli podi), this tastes divine. Ordering the 5 Litre pack next!',
    date: '28 Oct 2026',
    verifiedPurchase: true,
    productName: 'Traditional Wood Pressed Sesame Oil'
  }
];
