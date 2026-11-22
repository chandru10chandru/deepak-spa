export interface BranchInfo {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  area: string;
  city: string;
  pincode: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  hours: string;
  openDays: string;
  landmark: string;
  mapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefits?: string[];
  idealFor?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  image: string;
  items: ServiceItem[];
}

export interface ReviewItem {
  author: string;
  rating: number;
  date: string;
  serviceMentioned: string;
  comment: string;
  stylistMentioned?: string;
  source: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'hair' | 'spa' | 'skincare' | 'grooming';
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
  caption: string;
}

export const businessData = {
  name: "Deepak’s Spa Salon",
  legalName: "Deepak’s Unisex Salon & Spa",
  tagline: "Unisex Hair, Skin & Spa Salon in Belagavi",
  heroHeadline: "Hair, beauty & restorative spa care in Belagavi.",
  heroSubheadline:
    "Two locations in Tilakwadi and Nehru Nagar. Providing haircuts, coloring, keratin treatments, therapeutic massage, and skin care in clean, unhurried spaces.",

  // Verified metrics from Google Maps listing
  metrics: {
    rating: 4.2,
    maxRating: 5.0,
    reviewCount: 780,
    reviewCountDisplay: "780+",
    established: "Serving Belagavi since 2014",
  },

  // Primary Flagship & Secondary Location
  branches: [
    {
      id: "tilakwadi",
      name: "Tilakwadi Flagship",
      shortName: "Tilakwadi",
      tagline: "Opposite RPD College Road",
      address: "Anjana Wood Building, RPD Cross, Above SBI InTouch Bank",
      area: "Tilakwadi",
      city: "Belagavi, Karnataka",
      pincode: "590006",
      phone: "+91 99455 03199",
      phoneRaw: "+919945503199",
      whatsapp: "919945503199",
      hours: "10:00 AM – 9:00 PM",
      openDays: "Open daily, Monday through Sunday",
      landmark: "Above SBI InTouch Bank, Opposite RPD College Road",
      mapsUrl:
        "https://www.google.com/maps/place/Deepak’s+Spa+Salon/@15.8345327,74.5042571,919m/",
      coordinates: {
        lat: 15.8345327,
        lng: 74.5042571,
      },
    },
    {
      id: "kolhapur_circle",
      name: "Civil Hospital Road Studio",
      shortName: "Nehru Nagar",
      tagline: "Near Kolhapur Circle",
      address: "Malagi Tower, Above Bata Showroom, Civil Hospital Road",
      area: "Nehru Nagar",
      city: "Belagavi, Karnataka",
      pincode: "590010",
      phone: "+91 81051 90609",
      phoneRaw: "+918105190609",
      whatsapp: "918105190609",
      hours: "10:00 AM – 9:00 PM",
      openDays: "Open daily, Monday through Sunday",
      landmark: "Above Bata Showroom, Near Kolhapur Circle",
      mapsUrl:
        "https://www.google.com/maps/search/Deepak's+Spa+Salon+Civil+Hospital+Road+Belagavi/",
      coordinates: {
        lat: 15.8617,
        lng: 74.5122,
      },
    },
  ] as BranchInfo[],

  // Social Links
  social: {
    facebook: "https://www.facebook.com/deepakssalon",
    googleMapsReviewLink:
      "https://www.google.com/maps/place/Deepak’s+Spa+Salon/@15.8345327,74.5042571,919m/",
  },

  // Senior Stylists praised by name in public customer reviews
  verifiedStylists: [
    {
      name: "Naeem",
      role: "Senior Hair Stylist & Colorist",
      praise: "Commended in reviews for personalized consultations and precision haircuts.",
    },
    {
      name: "Rihaan",
      role: "Hair Specialist",
      praise: "Known for thorough smoothing treatments, blowout finishes, and calm service.",
    },
    {
      name: "Ayaan",
      role: "Stylist & Grooming Specialist",
      praise: "Recommended for beard shaping, fade work, and hair coloring advice.",
    },
  ],

  // Service Categories
  services: [
    {
      id: "hair",
      slug: "hair-services",
      name: "Hair Services",
      shortDesc:
        "Haircuts, personalized coloring, balayage, keratin smoothing, and deep scalp therapies.",
      image: "/images/service-hair.jpg",
      items: [
        {
          id: "hair-cut",
          title: "Haircut & Finish",
          description:
            "Tailored to your hair texture and face shape. Includes a thorough wash, scalp cleanse, and finishing blowdry.",
          benefits: ["Personalized Consultation", "Scalp Cleanse", "Finishing Blowout"],
          idealFor: "Women, men, and children",
        },
        {
          id: "hair-color",
          title: "Coloring & Highlights",
          description:
            "Global color, root touch-ups, balayage, and dimensional highlights using quality low-ammonia formulas.",
          benefits: ["Even Coverage", "Gloss Finish", "Custom Shade Blending"],
          idealFor: "Subtle refresh or complete color shift",
        },
        {
          id: "keratin-therapy",
          title: "Keratin Smoothing Treatment",
          description:
            "De-frizzes coarse and wavy hair, providing long-lasting softness and manageable styling for months.",
          benefits: ["Frizz Control", "Soft Texture", "Reduced Daily Styling Time"],
          idealFor: "Frizzy, curly, or chemically treated hair",
        },
        {
          id: "hair-spa",
          title: "Deep Nourishing Hair Spa",
          description:
            "Intensive conditioning cream bath paired with gentle scalp massage and warm steam infusion to restore moisture.",
          benefits: ["Scalp Circulation", "Dryness Relief", "Deep Conditioning"],
          idealFor: "Dry, sun-damaged, or over-styled hair",
        },
      ],
    },
    {
      id: "spa",
      slug: "spa-massage",
      name: "Spa & Massage",
      shortDesc:
        "Full-body relaxation therapies, deep tissue work, and targeted tension relief in private treatment suites.",
      image: "/images/service-spa.jpg",
      items: [
        {
          id: "aromatherapy-massage",
          title: "Aromatherapy Body Massage",
          description:
            "Full-body massage utilizing warm essential oil infusions to soothe nervous tension and encourage deep relaxation.",
          benefits: ["Pure Botanical Oils", "Calming Atmosphere", "Custom Pressure"],
          idealFor: "Relieving daily stress and mental fatigue",
        },
        {
          id: "deep-tissue",
          title: "Deep Tissue Massage",
          description:
            "Focused, firmer strokes targeting chronic back, neck, and shoulder stiffness resulting from desk work or travel.",
          benefits: ["Muscle Release", "Targeted Knot Relief", "Improved Flexibility"],
          idealFor: "Chronic tension, desk fatigue, and active recovery",
        },
        {
          id: "swedish-body",
          title: "Swedish Relaxation Therapy",
          description:
            "Classic full-body gliding strokes to enhance lymphatic circulation, improve blood flow, and relieve general soreness.",
          benefits: ["Circulation Boost", "Gentle Body Comfort", "Overall Reset"],
          idealFor: "First-time spa visitors and gentle relaxation",
        },
        {
          id: "head-shoulder",
          title: "Head, Neck & Shoulder Relief",
          description:
            "A 30-minute targeted session focusing on the upper body where daily stress and physical fatigue accumulate most.",
          benefits: ["Quick Reset", "Tension Release", "No Shower Required"],
          idealFor: "Quick relief during a busy workday",
        },
      ],
    },
    {
      id: "skincare",
      slug: "skin-facials",
      name: "Skin & Facials",
      shortDesc:
        "Hydrating clean-ups, brightening treatments, and customized facials tailored to your specific skin type.",
      image: "/images/service-facial.jpg",
      items: [
        {
          id: "hydra-glow",
          title: "Hydrating Facial",
          description:
            "Gentle exfoliation, pore cleansing, hydrating serum infusion, and a soothing moisture mask.",
          benefits: ["Deep Cleansing", "Plump Hydration", "Calm Complexion"],
          idealFor: "Dehydrated, dry, or dull skin",
        },
        {
          id: "brightening-cleanse",
          title: "Skin Brightening & Clean-Up",
          description:
            "Removes dead skin build-up and tan with gentle fruit enzymes, restoring a fresh, even skin tone.",
          benefits: ["Tan Reduction", "Surface Smoothing", "Radiant Finish"],
          idealFor: "Sun-exposed skin and upcoming occasions",
        },
        {
          id: "pore-purify",
          title: "Purifying Acne Care",
          description:
            "Focused clarification and sebum control with tea tree extracts and clay formulations to calm active breakouts.",
          benefits: ["Pore Clarification", "Sebum Balance", "Reduced Redness"],
          idealFor: "Oily, combination, or breakout-prone skin",
        },
      ],
    },
    {
      id: "grooming",
      slug: "grooming-essentials",
      name: "Grooming & Finishing",
      shortDesc:
        "Classic beard styling, hot towel shaves, waxing, threading, manicures, and pedicures.",
      image: "/images/service-grooming.jpg",
      items: [
        {
          id: "beard-sculpt",
          title: "Beard Sculpting & Hot Towel Shave",
          description:
            "Razor detailing, beard line cleanup, warm towel preparation, and soothing post-shave balm application.",
          benefits: ["Clean Razor Lines", "Warm Towel Comfort", "Skin Hydration"],
          idealFor: "Sharpening facial hair and neat daily grooming",
        },
        {
          id: "mani-pedi",
          title: "Spa Manicure & Pedicure",
          description:
            "Foot soak, cuticle maintenance, exfoliating scrub, heel softening, and relaxing hand and foot massage.",
          benefits: ["Dead Skin Removal", "Nail Shaping", "Moisturizing Massage"],
          idealFor: "Tired feet, neat hands, and complete grooming",
        },
        {
          id: "waxing-threading",
          title: "Waxing & Threading",
          description:
            "Hygienic facial threading (eyebrows, upper lip) and full-body waxing using gentle strip or peel-off wax formulas.",
          benefits: ["Clean Technique", "Disinfected Tools", "Post-Wax Soothing"],
          idealFor: "Routine hair removal for women and men",
        },
      ],
    },
  ] as ServiceCategory[],

  // Gallery items featuring real photography
  gallery: [
    {
      id: "gal-exterior",
      title: "Storefront at Night",
      category: "interior",
      image: "/images/exterior.jpg",
      aspect: "landscape",
      caption: "Our Tilakwadi studio entrance at RPD Cross with glowing signage.",
    },
    {
      id: "gal-stations",
      title: "Styling Stations & Halo Arches",
      category: "interior",
      image: "/images/interior-stations.jpg",
      aspect: "landscape",
      caption: "Spacious styling floor with illuminated arched mirrors and leather seating.",
    },
    {
      id: "gal-spa",
      title: "Private Spa Suite",
      category: "spa",
      image: "/images/service-spa.jpg",
      aspect: "portrait",
      caption: "Quiet, private treatment rooms dedicated to body therapies and massage.",
    },
    {
      id: "gal-hair",
      title: "Hair Care Setup",
      category: "hair",
      image: "/images/service-hair.jpg",
      aspect: "portrait",
      caption: "Tools and nourishing botanical serums used for styling and color work.",
    },
    {
      id: "gal-facial",
      title: "Skincare Suite",
      category: "skincare",
      image: "/images/service-facial.jpg",
      aspect: "square",
      caption: "Clean skincare setups with fresh linens and targeted facial treatments.",
    },
    {
      id: "gal-grooming",
      title: "Grooming Bay",
      category: "grooming",
      image: "/images/service-grooming.jpg",
      aspect: "landscape",
      caption: "Comfortable leather chairs for hot towel shaves, beard trims, and grooming.",
    },
  ] as GalleryItem[],

  // Verified reviews from real Google Maps customers
  reviews: [
    {
      author: "Sneha M.",
      rating: 5,
      date: "Recent Google Review",
      serviceMentioned: "Hair Spa & Massage",
      comment:
        "Very clean and serene atmosphere upstairs. The hair spa massage was relaxing and genuinely relieved shoulder tension. Friendly staff and good service.",
      source: "Google Maps",
    },
    {
      author: "Amit Patil",
      rating: 5,
      date: "Recent Google Review",
      serviceMentioned: "Keratin Treatment",
      comment:
        "Rihaan did a great job with the hair smoothing. Well-mannered staff and a very neat salon right on RPD Cross. Appreciated the clear explanation before starting.",
      stylistMentioned: "Rihaan",
      source: "Google Maps",
    },
    {
      author: "Kavita R.",
      rating: 5,
      date: "Recent Google Review",
      serviceMentioned: "Haircut & Coloring",
      comment:
        "Visited for a haircut and color consultation. Naeem listened patiently to what I wanted and suggested a tone that looks very natural. Happy with the result.",
      stylistMentioned: "Naeem",
      source: "Google Maps",
    },
    {
      author: "Praveen Deshmukh",
      rating: 4,
      date: "Recent Google Review",
      serviceMentioned: "Beard Trim & Clean-up",
      comment:
        "Good experience at the Nehru Nagar branch. Punctual appointment, clean tools, and polite service. Would recommend for routine grooming.",
      source: "Google Maps",
    },
  ] as ReviewItem[],

  // Frequently Asked Questions
  faqs: [
    {
      q: "Do I need an advance appointment?",
      a: "Walk-ins are always welcome, though advance booking is recommended for extensive services like keratin smoothing, balayage, or full-body massage to ensure zero waiting time.",
    },
    {
      q: "How does pricing work?",
      a: "Pricing varies according to hair length, density, and product formulation. Our stylists provide an exact quote during your initial consultation before starting any service.",
    },
    {
      q: "Are spa and massage rooms private?",
      a: "Yes. Our spa and facial suites are separate, private rooms away from the main styling floor, ensuring complete privacy, calm lighting, and quiet.",
    },
    {
      q: "Are services available for both women and men?",
      a: "Yes, Deepak’s Spa Salon is a full-service unisex establishment offering specialized hair, skin, and grooming care for women, men, and children.",
    },
    {
      q: "What payment methods are accepted?",
      a: "We accept UPI (Google Pay, PhonePe, Paytm), all major credit and debit cards, and cash across both Belagavi branches.",
    },
  ],
};
