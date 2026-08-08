export interface ServiceItem {
  id: string;
  name: string;
  category: 'hair' | 'skin' | 'bridal' | 'nails' | 'treatments';
  description: string;
  price: string;
  duration: string;
  iconName: string;
  isPopular?: boolean;
  tag?: string;
  benefits: string[];
  image: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  bio: string;
  image: string;
  certificates: string[];
  instagram?: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  billingPeriod: string;
  features: string[];
  isPopular?: boolean;
}

export interface BridalPackage {
  id: string;
  title: string;
  price: string;
  duration: string;
  description: string;
  includes: string[];
  badge?: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'bridal' | 'skin' | 'nails';
  imageUrl: string;
  beforeUrl?: string;
  afterUrl?: string;
  isBeforeAfter?: boolean;
  description: string;
  likes: number;
}

export interface Testimonial {
  id: string;
  name: string;
  serviceTaken: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
  isGoogleVerified?: boolean;
}

export const SALON_INFO = {
  name: "Salon Of Creation",
  tagline: "Luxury Hair • Beauty • Bridal Studio",
  address: "101, Shree Krishna Business Hub, Near CG Road, Navrangpura, Ahmedabad, Gujarat 380009",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "hello@salonofcreation.com",
  instagram: "https://instagram.com/salonofcreation",
  hours: "Monday - Sunday | 10:00 AM – 9:00 PM",
  googleRating: 4.9,
  happyClientsCount: "5000+",
  experienceYears: "10+ Years",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "hair-cut",
    name: "Hair Cut & Precision Styling",
    category: "hair",
    description: "Bespoke hair design tailored to your face shape, hair density, and lifestyle by our master creative directors.",
    price: "₹1,200 - ₹2,500",
    duration: "45 - 60 mins",
    iconName: "Scissors",
    isPopular: true,
    tag: "Signature",
    benefits: ["Custom Consultation", "Luxury Head Massage & Wash", "Blowdry & Styling", "Post-care Hair Advice"],
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "hair-styling",
    name: "Luxury Hair Styling & Blowouts",
    category: "hair",
    description: "Red-carpet blowouts, hollywood waves, structured updos, and editorial styling using Dyson and Balmain Couture products.",
    price: "₹1,500 - ₹3,500",
    duration: "45 mins",
    iconName: "Sparkles",
    benefits: ["Heat Protection Shield", "Volumizing Treatment", "Long-lasting Hold", "Shine Polish finish"],
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "hair-coloring",
    name: "Creative Hair Coloring & Balayage",
    category: "hair",
    description: "Custom hand-painted balayage, ombre, global highlights, and ammonia-free global color using L'Oréal Professionnel & Olaplex.",
    price: "₹4,500 - ₹12,000",
    duration: "2 - 3.5 hrs",
    iconName: "Palette",
    isPopular: true,
    tag: "Trending",
    benefits: ["Olaplex Bond Protection", "Ammonia-Free Options", "Gloss & Toner Lock", "Custom Shade Blending"],
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "hair-spa",
    name: "Hydrating & Repairing Hair Spa",
    category: "hair",
    description: "Deep conditioning steam therapy infused with Moroccan Argan oil and caviar elixir for brittle, thirsty locks.",
    price: "₹2,200 - ₹4,000",
    duration: "60 mins",
    iconName: "Feather",
    benefits: ["Scalp Detoxification", "Aromatherapy Head Massage", "Cuticle Sealing", "Silk Texture Restoration"],
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "keratin",
    name: "Keratin Smoothing Therapy",
    category: "treatments",
    description: "Rebuild hair fiber, eliminate 95% frizz, and achieve touchably soft, glossy hair that stays silky for up to 5 months.",
    price: "₹6,000 - ₹14,000",
    duration: "2.5 - 3 hrs",
    iconName: "ShieldCheck",
    isPopular: true,
    tag: "Best Seller",
    benefits: ["Frizz Elimination", "Humidity Resistance", "Drastic Blowdry Time Reduction", "Formaldehyde Free Formula"],
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "smoothening",
    name: "Cysteine & Smoothening System",
    category: "treatments",
    description: "Organic amino-acid complex for smooth, manageable natural straight hair with vibrant movement and healthy shine.",
    price: "₹5,500 - ₹12,500",
    duration: "2.5 hrs",
    iconName: "Flame",
    benefits: ["Plant Amino Acids", "Natural Body & Bounce", "Zero Harsh Chemicals", "Intense Moisture Retention"],
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "facial",
    name: "Radiance & Youth Elixir Facial",
    category: "skin",
    description: "High-performance clinical facials including 24K Gold HydraFacial, Vitamin C Glow, and Collagen Elasticity boost.",
    price: "₹3,500 - ₹8,500",
    duration: "75 mins",
    iconName: "Sun",
    isPopular: true,
    tag: "Glow Specialist",
    benefits: ["Ultrasonic Pore Cleaning", "LED Light Therapy", "Micro-current Lifting", "Hyaluronic Acid Plumping"],
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cleanup",
    name: "Deep Pore Organic Cleanup",
    category: "skin",
    description: "Gentle exfoliation, blackhead extraction, and soothing herbal mask to revive tired skin and restore clarity.",
    price: "₹1,800 - ₹2,800",
    duration: "45 mins",
    iconName: "Sparkle",
    benefits: ["Instant De-tan", "Unclogged Pores", "Soothing Cold Therapy", "Balanced Oil Production"],
    image: "https://images.unsplash.com/photo-1512290900676-26c2bfb964ae?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "threading",
    name: "Precision Eyebrow & Facial Threading",
    category: "skin",
    description: "Surgical precision brow shaping and facial hair removal using organic anti-bacterial Egyptian cotton thread.",
    price: "₹200 - ₹800",
    duration: "15 - 30 mins",
    iconName: "Eye",
    benefits: ["Symmetrical Arching", "Hypoallergenic", "Soothing Aloe Post-care", "Crisp Clean Definition"],
    image: "https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "waxing",
    name: "Painless Rica & Liposoluble Waxing",
    category: "skin",
    description: "Gentle Italian Rica wax enriched with avocado oil and titanium dioxide for silky smooth, stubble-free skin.",
    price: "₹800 - ₹3,500",
    duration: "30 - 60 mins",
    iconName: "Smile",
    benefits: ["Zero Skin Redness", "Ingrown Hair Prevention", "Slow Regrowth", "Deep Skin Nourishment"],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "makeup",
    name: "High-Definition Glam Makeup",
    category: "bridal",
    description: "Airbrush and HD makeup for parties, sangeet, anniversaries, and editorial shoots using Charlotte Tilbury & NARS.",
    price: "₹4,000 - ₹8,500",
    duration: "60 - 90 mins",
    iconName: "HeartHandshake",
    benefits: ["Waterproof 18-Hr Hold", "HD Camera Ready", "Lash Extensions Included", "Customized Lip & Eye Look"],
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bridal-makeup",
    name: "Royal Couture Bridal Makeup",
    category: "bridal",
    description: "Our prized signature bridal transformation: HD/Airbrush makeup, hair sculpting, saree/dupatta draping, and jewelry setting.",
    price: "₹18,000 - ₹35,000",
    duration: "3 - 4 hrs",
    iconName: "Crown",
    isPopular: true,
    tag: "Exclusive",
    benefits: ["Pre-Bridal Trial", "Luxury Bridal Dressing Suite", "Senior Master Artist Only", "Complimentary Touch-Up Kit"],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "nail-services",
    name: "Nail Couture & Gel Extensions",
    category: "nails",
    description: "Acrylic and Russian gel extensions, 3D nail art, chrome dust, French tips, and luxury spa pedicures.",
    price: "₹1,500 - ₹4,500",
    duration: "60 - 90 mins",
    iconName: "Gem",
    benefits: ["Non-Chipping Gel Polish", "Custom 3D Embellishments", "Cuticle Health Care", "High-Shine Topcoat"],
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80"
  }
];

export const TEAM_MEMBERS: Stylist[] = [
  {
    id: "stylist-1",
    name: "Ananya Malhotra",
    role: "Creative Director & Master Hair Artist",
    experience: "12+ Years Experience",
    specialization: "Precision Cuts, Balayage, Keratin & Hair Architecture",
    bio: "Trained at Vidal Sassoon Academy London and TONI&GUY Singapore. Ananya has styled celebrity clientele across Mumbai and Ahmedabad.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    certificates: ["Vidal Sassoon Diploma", "L'Oreal Master Colorist", "Olaplex Certified Ambassador"],
    rating: 4.98
  },
  {
    id: "stylist-2",
    name: "Karan Mehta",
    role: "Lead Celebrity Bridal Makeup Artist",
    experience: "10+ Years Experience",
    specialization: "Royal Bridal Makeovers, Airbrush Couture, Glass Skin HD Makeup",
    bio: "Renowned for crafting ethereal, glowing brides. Karan brings precision color theory and luxury international products to every bride.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    certificates: ["MAC Pro Certified", "Charlotte Tilbury Masterclass", "Airbrush HD Specialist"],
    rating: 5.0
  },
  {
    id: "stylist-3",
    name: "Pooja Shah",
    role: "Senior Skin Specialist & HydraFacial Expert",
    experience: "8+ Years Experience",
    specialization: "Clinical Anti-Aging Facials, Dermaplaning, Organic Glow Therapies",
    bio: "Certified cosmetologist specializing in advanced skin analysis, bridal skin prep regimes, and non-invasive glow enhancements.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    certificates: ["CIDESCO Cosmetologist", "HydraFacial MD Certified", "Dermalogica Skin Expert"],
    rating: 4.95
  },
  {
    id: "stylist-4",
    name: "Rohan Varma",
    role: "Senior Hair Care & Chemical Specialist",
    experience: "9+ Years Experience",
    specialization: "Cysteine, Botoplex, Smooth Therapy, Men's Grooming",
    bio: "Known for hair rehab transformations, repairing compromised cuticles, and bespoke hair re-texturizing techniques.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    certificates: ["Schwarzkopf Royal Colorist", "Global Keratin Educator"],
    rating: 4.92
  }
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: "royal-bride",
    title: "The Royal Creation Empress Package",
    price: "₹45,000",
    duration: "3 Pre-Bridal Days + Wedding Day",
    description: "The ultimate red-carpet bridal metamorphosis covering pre-wedding skin therapies, body polishing, luxury hair spa, and wedding day HD/Airbrush makeup.",
    badge: "Most Popular",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    includes: [
      "Signature HD Airbrush Wedding Makeup",
      "Complimentary Pre-Bridal Makeup Trial",
      "Full Body Gold Glow Scrub & Polishing",
      "2 Luxury Hydra-Glow Facials",
      "Keratin / Botoplex Hair Therapy",
      "Russian Gel Nail Extensions & Bridal Art",
      "Rica Waxing, Threading & Spa Pedicure",
      "Dupatta Draping & Jewelry Styling",
      "VIP Private Bridal Suite Reservation"
    ]
  },
  {
    id: "golden-goddess",
    title: "Golden Goddess Bridal Package",
    price: "₹32,000",
    duration: "2 Pre-Bridal Days + Wedding Day",
    description: "Ethereal glow and timeless hair couture for the modern bride seeking immaculate elegance on her main ceremony.",
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    includes: [
      "HD Bridal Makeup & Sculpted Hairdo",
      "Radiance Vitamin C Facial",
      "Full Body De-tan & Hydrating Massage",
      "Nail Extensions with Chrome Polish",
      "Hair Spa & Deep Cuticle Seal",
      "Full Body Rica Waxing & Threading",
      "Saree Draping & Lash Extensions"
    ]
  },
  {
    id: "sangeet-glam",
    title: "Sangeet & Reception Glam Duo",
    price: "₹22,000",
    duration: "2 Functions",
    description: "High-octane glamour crafted for your pre-wedding celebrations, cocktail night, or grand reception party.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    includes: [
      "2 Full Function HD Makeup Looks",
      "2 Designer Hair Transformations",
      "Eyelash Extensions & Jewel Setting",
      "Outfit Draping & Styling",
      "Instant De-tan Face Spa"
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "silver-pass",
    name: "Silver Prestige Pass",
    tagline: "Essential luxury care for monthly pampering",
    price: "₹2,999",
    billingPeriod: "/ month",
    features: [
      "1 Hair Cut & Styling per month",
      "1 Radiance Cleanup or De-tan Spa",
      "15% OFF on all additional hair treatments",
      "Priority weekend appointment booking",
      "Complimentary beverage bar service"
    ]
  },
  {
    id: "gold-luxe",
    name: "Gold Luxe VIP Club",
    tagline: "The preferred choice for hair & skin connoisseurs",
    price: "₹5,999",
    billingPeriod: "/ month",
    isPopular: true,
    features: [
      "2 Hair Cuts & Bespoke Blowouts",
      "1 Hydra-Glow Facial or 2 Organic Cleanups",
      "1 Deep Hydration Hair Spa",
      "25% OFF on Keratin, Color & Balayage",
      "Complimentary Eyebrow & Upperlip threading",
      "Priority VIP Private Salon Bay access",
      "1 Guest Complimentary Blowdry Pass / mo"
    ]
  },
  {
    id: "platinum-royale",
    name: "Platinum Creation Royale",
    tagline: "Uncompromised unlimited luxury concierge access",
    price: "₹11,999",
    billingPeriod: "/ month",
    features: [
      "Unlimited Blowouts & Hair Styling",
      "Monthly Keratin Touch-Up or Cysteine Spa",
      "2 Clinical 24K Gold Facials",
      "35% OFF on Bridal & Event Makeups",
      "Unlimited Gel Polish & Nail Care",
      "Dedicated Personal Stylist Concierge",
      "Home Luxury Service Option (Select Areas)"
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Honey Caramel Balayage & Silk Waves",
    category: "hair",
    imageUrl: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=80",
    beforeUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
    afterUrl: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=80",
    isBeforeAfter: true,
    description: "Seamless hand-painted dimensional highlights with Olaplex bond repair.",
    likes: 342
  },
  {
    id: "g2",
    title: "Royal Crimson Bridal Makeover",
    category: "bridal",
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80",
    description: "Airbrush HD porcelain skin with champagne gold eyelids and traditional dupata sculpting.",
    likes: 890
  },
  {
    id: "g3",
    title: "Glass Skin HydraFacial Glow",
    category: "skin",
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80",
    beforeUrl: "https://images.unsplash.com/photo-1512290900676-26c2bfb964ae?auto=format&fit=crop&w=1000&q=80",
    afterUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80",
    isBeforeAfter: true,
    description: "Clinical skin resurfacing revealing crystal clear hydration.",
    likes: 412
  },
  {
    id: "g4",
    title: "Frizz-Free Keratin Transformation",
    category: "hair",
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80",
    beforeUrl: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1000&q=80",
    afterUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80",
    isBeforeAfter: true,
    description: "Tamed wild, damaged curls into zero-frizz reflective mirrors.",
    likes: 625
  },
  {
    id: "g5",
    title: "Rose Gold Russian Gel Nail Extensions",
    category: "nails",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=80",
    description: "Handcrafted Swarovski crystals and chrome foil accents.",
    likes: 278
  },
  {
    id: "g6",
    title: "Cocktail Glam Soft Smokey Eye",
    category: "bridal",
    imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80",
    description: "Sophisticated nude lips and feline winged liner for Sangeet night.",
    likes: 511
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Riddhi Parikh",
    serviceTaken: "Keratin Treatment & Balayage",
    rating: 5,
    date: "2 weeks ago",
    comment: "Salon Of Creation is in a league of its own in Ahmedabad! Ananya worked magic on my hair. The balayage blend is completely seamless, and the keratin made my hair so soft and manageable. Worth every single rupee!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    isGoogleVerified: true
  },
  {
    id: "t2",
    name: "Meera Shah",
    serviceTaken: "The Royal Creation Empress Bridal Package",
    rating: 5,
    date: "1 month ago",
    comment: "I booked Karan for my wedding makeup and pre-bridal services. Everyone at my reception was blown away by my glow! My makeup stayed flawless for 14 hours without setting into lines or getting oily. Truly felt like royalty.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    isGoogleVerified: true
  },
  {
    id: "t3",
    name: "Priya Patel",
    serviceTaken: "24K Gold HydraFacial",
    rating: 5,
    date: "3 weeks ago",
    comment: "Pooja is an absolute genius with skincare. The atmosphere is quiet, ultra-hygienic, and smells divine. My skin hasn't looked this hydrated and luminous in years!",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    isGoogleVerified: true
  },
  {
    id: "t4",
    name: "Nisha & Aarav Joshi",
    serviceTaken: "Gold Luxe VIP Club Members",
    rating: 5,
    date: "1 week ago",
    comment: "My husband and I have been visiting Salon Of Creation on CG Road for over 2 years now. Their consistency, professionalism, and warmth make every appointment a therapeutic retreat.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    isGoogleVerified: true
  }
];

export const FAQS = [
  {
    q: "How do I book an appointment at Salon Of Creation?",
    a: "You can book directly through our website booking form, click our Floating WhatsApp button, or use our AI Concierge bot available 24/7. You will receive an instant confirmation on WhatsApp and email."
  },
  {
    q: "Where is Salon Of Creation located in Ahmedabad?",
    a: "We are conveniently located at 101, Shree Krishna Business Hub, Near CG Road, Navrangpura, Ahmedabad, Gujarat 380009. Ample valet parking is available."
  },
  {
    q: "What products do you use for hair and skin treatments?",
    a: "We strictly use premium international brands including L'Oréal Professionnel, Olaplex, Dyson Supersonic, Moroccan Oil, Charlotte Tilbury, MAC, NARS, and Dermalogica."
  },
  {
    q: "Do you offer pre-bridal consultations and makeup trials?",
    a: "Yes! All our bridal packages include a complimentary in-studio consultation and pre-bridal makeup trial session with our Senior Master Bridal Artist."
  },
  {
    q: "What are your business operating hours?",
    a: "We are open Monday through Sunday from 10:00 AM to 9:00 PM. Prior appointments are highly recommended for weekend sessions."
  }
];
