// NoBroker pSEO Data
const NOBROKER_DATA = {
  services: [
    { slug: "home-interior-designers", name: "Home Interior Designers", icon: "🏠", avgCost: "₹8–25 Lakh", avgTime: "45–90 days" },
    { slug: "modular-kitchen-designers", name: "Modular Kitchen Designers", icon: "🍳", avgCost: "₹1.5–6 Lakh", avgTime: "15–30 days" },
    { slug: "home-renovation-services", name: "Home Renovation Services", icon: "🔨", avgCost: "₹3–15 Lakh", avgTime: "30–60 days" },
    { slug: "turnkey-home-interior-services", name: "Turnkey Home Interior Services", icon: "🔑", avgCost: "₹12–40 Lakh", avgTime: "60–120 days" },
    { slug: "space-saving-interior-solutions", name: "Space-Saving Interior Solutions", icon: "📐", avgCost: "₹2–8 Lakh", avgTime: "20–40 days" },
    { slug: "bathroom-interior-designers", name: "Bathroom Interior Designers", icon: "🚿", avgCost: "₹80K–3 Lakh", avgTime: "10–20 days" },
    { slug: "office-interior-designers", name: "Office Interior Designers", icon: "💼", avgCost: "₹5–20 Lakh", avgTime: "30–75 days" },
    { slug: "luxury-interior-designers", name: "Luxury Interior Designers", icon: "✨", avgCost: "₹25–80 Lakh", avgTime: "90–180 days" }
  ],
  localities: {
    malad: {
      name: "Malad", fullName: "Malad, Mumbai",
      zone: "Western Suburbs",
      pin: "400064",
      avgPropertyValue: "₹1.2–2.8 Cr",
      population: "8.5 Lakh",
      schools: 42, hospitals: 18, malls: 4, restaurants: 320, parks: 12, designStudios: 28,
      livabilityScore: 74,
      avgInteriorCost: "₹7.5 Lakh",
      topStyles: ["Contemporary", "Scandinavian", "Minimalist"],
      nearbyLocalities: ["goregaon", "kandivali", "borivali"],
      aboutText: "Malad is a thriving residential hub in Mumbai's western suburbs, known for its blend of affordable and mid-segment housing. With large residential societies like Inorbit Malad catchment, Evershine Nagar, and Mindspace corridor, demand for quality interior design has surged. The area attracts both nuclear families and working professionals seeking stylish, functional spaces."
    },
    goregaon: {
      name: "Goregaon", fullName: "Goregaon, Mumbai",
      zone: "Western Suburbs",
      pin: "400063",
      avgPropertyValue: "₹1.5–3.2 Cr",
      population: "9.2 Lakh",
      schools: 55, hospitals: 22, malls: 3, restaurants: 410, parks: 15, designStudios: 35,
      livabilityScore: 79,
      avgInteriorCost: "₹8.8 Lakh",
      topStyles: ["Modern", "Contemporary", "Industrial"],
      nearbyLocalities: ["malad", "andheri", "jogeshwari"],
      aboutText: "Goregaon is one of Mumbai's most sought-after residential and commercial destinations, home to Film City and a booming corporate belt. The mix of high-rises in Oberoi Garden City and Film City Road has created significant demand for premium interior design services, especially from entertainment industry professionals and tech workers."
    },
    andheri: {
      name: "Andheri", fullName: "Andheri, Mumbai",
      zone: "Western Suburbs",
      pin: "400053",
      avgPropertyValue: "₹2–5 Cr",
      population: "18.3 Lakh",
      schools: 89, hospitals: 41, malls: 8, restaurants: 780, parks: 22, designStudios: 67,
      livabilityScore: 82,
      avgInteriorCost: "₹11.2 Lakh",
      topStyles: ["Contemporary", "Luxury", "Eclectic"],
      nearbyLocalities: ["goregaon", "bandra", "vile-parle"],
      aboutText: "Andheri is Mumbai's commercial powerhouse and one of its most cosmopolitan localities. Home to Bollywood studios, SEEPZ, and a sprawling commercial district, Andheri has some of the city's highest demand for premium home and office interiors. The diverse population — from media professionals to tech entrepreneurs — demands cutting-edge design sensibilities."
    },
    bandra: {
      name: "Bandra", fullName: "Bandra, Mumbai",
      zone: "Western Suburbs",
      pin: "400050",
      avgPropertyValue: "₹4–15 Cr",
      population: "6.8 Lakh",
      schools: 48, hospitals: 19, malls: 5, restaurants: 620, parks: 10, designStudios: 52,
      livabilityScore: 88,
      avgInteriorCost: "₹18.5 Lakh",
      topStyles: ["Luxury", "Contemporary", "Art Deco"],
      nearbyLocalities: ["andheri", "khar", "juhu"],
      aboutText: "Bandra — Mumbai's 'Queen of Suburbs' — is the city's most premium residential address. Celebrity homes, sea-facing penthouses, and heritage bungalows define the Bandra landscape. Interior designers working in Bandra routinely handle some of the highest-budget projects in Mumbai, with clients demanding world-class materials, bespoke furniture, and architectural finesse."
    },
    powai: {
      name: "Powai", fullName: "Powai, Mumbai",
      zone: "Eastern Suburbs",
      pin: "400076",
      avgPropertyValue: "₹1.8–4.5 Cr",
      population: "5.1 Lakh",
      schools: 31, hospitals: 14, malls: 2, restaurants: 290, parks: 18, designStudios: 29,
      livabilityScore: 85,
      avgInteriorCost: "₹13.4 Lakh",
      topStyles: ["Contemporary", "Scandinavian", "Japandi"],
      nearbyLocalities: ["vikhroli", "kanjurmarg", "ghatkopar"],
      aboutText: "Powai is Mumbai's IIT-India ecosystem hub, attracting tech professionals, startup founders, and executives from Hiranandani Gardens and the surrounding commercial belt. With excellent infrastructure and a planned township feel, Powai residents invest heavily in quality interiors — especially modular kitchens, home offices, and contemporary living spaces."
    },
    juhu: {
      name: "Juhu", fullName: "Juhu, Mumbai",
      zone: "Western Suburbs",
      pin: "400049",
      avgPropertyValue: "₹5–20 Cr",
      population: "3.2 Lakh",
      schools: 28, hospitals: 12, malls: 2, restaurants: 340, parks: 8, designStudios: 41,
      livabilityScore: 86,
      avgInteriorCost: "₹22 Lakh",
      topStyles: ["Luxury", "Coastal Contemporary", "Eclectic"],
      nearbyLocalities: ["bandra", "andheri", "vile-parle"],
      aboutText: "Juhu is synonymous with luxury living in Mumbai — home to Bollywood royalty, business magnates, and NRI investors. The beachfront location and sprawling bungalows make it one of India's most prestigious addresses. Interior projects here are typically high-ticket, often involving complete overhauls of 4000+ sq ft properties with premium imported materials."
    }
  },
  designers: [
    { name: "Riya Kapoor Interiors", rating: 4.9, reviews: 127, speciality: "Contemporary & Modern", price: "₹150/sq ft", verified: true, img: "RK" },
    { name: "Mehta Design Studio", rating: 4.8, reviews: 94, speciality: "Luxury & Premium", price: "₹220/sq ft", verified: true, img: "MD" },
    { name: "Shreya Spaces", rating: 4.7, reviews: 203, speciality: "Modular & Functional", price: "₹110/sq ft", verified: true, img: "SS" },
    { name: "Urban Nest Designs", rating: 4.8, reviews: 156, speciality: "Scandinavian & Minimal", price: "₹130/sq ft", verified: false, img: "UN" },
    { name: "The Interior Co.", rating: 4.9, reviews: 88, speciality: "Eclectic & Bespoke", price: "₹190/sq ft", verified: true, img: "IC" }
  ],
  faqs: {
    general: [
      { q: "What is the average interior design cost in {locality}, Mumbai?", a: "The average interior design cost in {locality} ranges from {minCost} to {maxCost} depending on scope, materials, and designer. A standard 2BHK full home interior typically costs ₹6–12 Lakh, while premium projects can go up to ₹25 Lakh." },
      { q: "How long does an interior design project take in {locality}?", a: "Most interior design projects in {locality} take 45–90 days for a standard 2BHK. Modular kitchens take 15–25 days, while full turnkey projects for larger homes can take 3–6 months." },
      { q: "Is {locality} a good area to hire an interior designer?", a: "Yes! {locality} has a growing ecosystem of verified interior designers on NoBroker. The area has {studios}+ design studios with professionals experienced in local building regulations and supplier networks." },
      { q: "What are the most popular interior styles in {locality}?", a: "The most popular styles in {locality} are {styles}. Contemporary and modular designs are most sought-after due to the compact apartment sizes typical in Mumbai's western suburbs." }
    ]
  }
};
