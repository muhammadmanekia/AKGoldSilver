// Shared site data. All copy is verbatim from https://www.akgoldandsilvertx.com/

export const siteName = "AK Gold & Silver";

export const contact = {
  phone: "(972) 469-9000",
  phoneHref: "tel:+19724699000",
  email: "panjetan110inc@gmail.com",
  emailHref: "mailto:panjetan110inc@gmail.com",
  addressName: "AK Gold & Silver",
  responseNote: "We usually respond within one business day.",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d707.973875435071!2d-96.9104842295429!3d32.98101717028943!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c2580f4485075%3A0x3886a482c9c65ba!2sAK%20Gold%20%26%20Silver%20Wholesale!5e1!3m2!1sen!2sus!4v1790085485296!5m2!1sen!2sus",
} as const;

export const locations = [
  { name: "Carrollton", street: "2640 Old Denton Rd #262", cityStateZip: "Carrollton, TX 75007" },
  { name: "Highland Village", street: "2570 Justin Rd, Suite 135", cityStateZip: "Highland Village, TX 75077" },
] as const;

export const hours = {
  days: "Mon - Sun",
  time: "7:00 am - 11:30 pm",
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const services = [
  {
    slug: "gold-jewelry",
    title: "Gold Jewelry",
    href: "/gold-jewelry",
    image: "/images/service-gold.jpeg",
    description:
      "Sell or appraise your gold jewelry with transparent market pricing and professional evaluations. We assess rings, necklaces, bracelets, earrings, and other gold pieces based on their authenticity, purity, and current market value.",
  },
  {
    slug: "precious-metals---bullion",
    title: "Precious Metals & Bullion",
    href: "/precious-metals---bullion",
    image: "/images/service-bullion.jpeg",
    description:
      "Get competitive market-based pricing for precious metals, bullion, coins, and other valuable metal assets. Our professional appraisals provide clear valuations with no obligation, helping you understand what your gold and silver are worth.",
  },
  {
    slug: "sterling-silver-sets",
    title: "Sterling Silver Sets",
    href: "/sterling-silver-sets",
    image: "/images/service-silver.jpeg",
    description:
      "Bring your sterling silver sets in for a professional appraisal based on purity, weight, condition, and current market prices. We evaluate silverware, serving pieces, and complete sets with straightforward pricing and no-pressure service.",
  },
  {
    slug: "luxury-watches",
    title: "Luxury Watches",
    href: "/luxury-watches",
    image: "/images/service-watches.jpeg",
    description:
      "Receive professional appraisals for authentic Rolex and other high-end luxury timepieces. We evaluate watches based on authenticity, brand, model, condition, and current market demand to provide a transparent valuation.",
  },
] as const;

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [{ label: "Recent Work", href: "/recent-work" }],
  },
  {
    label: "Services",
    href: "#",
    children: services.map(({ title, href }) => ({ label: title, href })),
  },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  eyebrow: "Dallas's Trusted Gold Wholesale Dealer",
  title: "Top Gold & Jewelry Exchange Services In Dallas, TX.",
  brand: "AK Gold & Silver",
  body: ", providing the best gold & jewelry exchange services in Dallas, TX and the surrounding area.",
  serving: "Serving Dallas & Surrounding Areas",
  image: "/images/hero.jpeg",
  primaryCta: { label: "Contact Us", href: "/contact" },
  callCta: `Call ${contact.phone}`,
} as const;

export const reviewsHeading = { line1: "Rated 5 Stars By", line2: "25+ Clients" } as const;

export const reviews = [
  { quote: "They did a great job helping me get rid of some old jewelry and are extremely personable.", name: "Aaron C." },
  { quote: "Great to work with. Very accommodating and great price.", name: "Griffin G." },
  { quote: "Always professional, quick responses, and friendly customer service!", name: "Joe A." },
  { quote: "Awesome place to sell your gold or silver. Very honest and fair will be coming back.", name: "Randy W." },
  { quote: "Best experience selling gold & silver and best prices!", name: "Jake S." },
] as const;

export const servicesSection = {
  eyebrow: "Our Services",
  title: "Gold & Jewelry Exchange Services",
  cardLabel: "Service",
  cardLink: "Learn More",
} as const;

export const stats = [
  { target: 15, suffix: "+", label: "Years Experience", description: "Providing trusted gold, silver, jewelry, and luxury watch exchange services." },
  { target: 10000, suffix: "+", label: "Items Evaluated", description: "Gold, silver, jewelry, and luxury items professionally evaluated." },
  { target: 5000, suffix: "+", label: "Customers Served", description: "Helping customers turn valuable assets into immediate cash with honest, transparent service." },
  { target: 100, suffix: "%", label: "Customer Satisfaction", description: "Building lasting trust through fair offers, expert evaluations, and a seamless selling experience." },
] as const;

export const statsDurationMs = 1000;

export const serviceArea = {
  eyebrow: "SERVICE AREA",
  title: "Proudly Serving Dallas & Surrounding Areas",
  paragraph:
    "At AK Gold & Silver, we provide transparent valuations and top market payouts for your precious metals, jewelry, and luxury timepieces. Visit our secure location for a free, no-obligation appraisal and walk out with immediate payment.",
  features: [
    { title: "Local Experts", text: "We know the market and are committed to our community." },
    { title: "Fast Response", text: "Quick scheduling and reliable service when you need it most." },
  ],
  areasTitle: "Areas We Serve",
  notFoundTitle: "Don't see your area?",
  notFoundText: "Contact us to see if we service your location!",
  cta: { label: "Contact Us", href: "/contact" },
  map: { lat: 32.9856722, lng: -96.907831, radiusMeters: 45061.632, zoom: 9 },
} as const;

const cityNames = [
  "Carrollton",
  "Coppell",
  "Denton",
  "Euless",
  "Frisco",
  "Highland Village",
  "Lewisville",
  "Little Elm",
  "North Richland Hills",
  "Plano",
] as const;

// Live hrefs use the lowercase city name, with spaces kept for multi-word cities
export const cities = cityNames.map((name) => ({
  name,
  href: `/service-areas/${name.toLowerCase()}`,
}));

export const whyChoose = {
  eyebrow: "Who We Are",
  titlePrefix: "Why Choose ",
  titleBrand: "AK Gold & Silver",
  titleSuffix: "?",
  paragraph:
    "At AK Gold & Silver, we make selling your precious metals, jewelry, and luxury watches simple, secure, and rewarding. Our team provides honest valuations, competitive market-based offers, and a transparent appraisal process so you can feel confident every step of the way. Whether you are selling gold bullion, jewelry, estate pieces, or luxury timepieces, we provide professional service and immediate payment from a trusted local exchange.",
  image: "/images/why-choose.jpeg",
  bullets: [
    "Receive honest, accurate appraisals with clear explanations and no hidden fees or obligations.",
    "Get top market payouts based on current precious metal values and item condition.",
    "Our knowledgeable team evaluates gold, silver, jewelry, and luxury watches with care and precision.",
    "Sell your valuables in a trusted, professional location designed for your peace of mind.",
    "Turn unwanted valuables into immediate financial liquidity with quick, convenient payouts.",
  ],
} as const;

export const faqSection = {
  eyebrow: "FAQ",
  title: "Frequently Asked Questions",
  intro: "Here are some of the most common questions we get. Can't find what you're looking for? Contact Us!",
} as const;

export const faqs = [
  {
    question: "What types of gold and silver do you buy?",
    answer:
      "We evaluate gold jewelry, silver items, bullion, coins, scrap metal, and other precious metal valuables based on purity, weight, authenticity, and current market conditions.",
  },
  {
    question: "How is the value of my gold or silver determined?",
    answer:
      "Our professional appraisals consider the metal's purity, weight, authenticity, condition, and current market pricing to provide a transparent valuation.",
  },
  {
    question: "Do I need an appointment for an appraisal?",
    answer:
      "Appointments are not required, but you can visit our Carrollton and Highland Village locations for a private, professional, no-obligation appraisal of your valuables.",
  },
  {
    question: "Do you buy luxury watches?",
    answer:
      "Yes, we evaluate authentic Rolex and other luxury timepieces based on brand, model, authenticity, condition, and current market demand.",
  },
  {
    question: "Will I receive cash for my items?",
    answer:
      "After your items are professionally evaluated and you accept the offer, you can walk out with cash the same day.",
  },
  {
    question: "Do you provide no-obligation appraisals?",
    answer:
      "Yes, our professional appraisals are completely no-obligation, allowing you to understand the current market value of your gold, silver, bullion, jewelry, or luxury watches before deciding to sell.",
  },
] as const;

export const contactSection = {
  eyebrow: "CONTACT US",
  title: "We're Here To Help",
  intro: "Have a question or ready to get started? Fill out the form and we'll get back to you as soon as possible.",
  callLabel: "Call Us",
  emailLabel: "Email Us",
  locationLabel: "Our Locations",
  privacy: "Your information is secure and will never be shared.",
  submitLabel: "Send Message",
  success: { title: "Thank you for contacting us.", text: "We will get back to you as soon as possible." },
  error: { title: "Oops, there was an error sending your message.", text: "Please try again later." },
} as const;

export const formServiceOptions = [
  "General Inquiry",
  "Gold Jewelry",
  "Precious Metals & Bullion",
  "Sterling Silver Sets",
  "Luxury Watches",
] as const;

export const formFields = {
  name: { label: "Name", placeholder: "Name" },
  phone: { label: "Phone", placeholder: "Phone" },
  email: { label: "Email", placeholder: "Email" },
  service: { label: "What Service?", placeholder: "Service Needed" },
  location: { label: "Location", placeholder: "Preferred Location" },
  date: { label: "Preferred Appointment Date" },
  time: { label: "Preferred Appointment Time" },
  description: { label: "Short Description", placeholder: "How can we help you?" },
} as const;

export const footer = {
  paragraph:
    "At AK Gold & Silver, we provide transparent valuations and top market payouts for your precious metals, jewelry, and luxury timepieces.",
  contactTitle: "Contact Us",
  hoursTitle: "Business Hours",
  copyright: "© 2026 All Rights Reserved | AK Gold & Silver Wholesale",
  privacy: { label: "Privacy Policy", href: "/privacy-policy" },
} as const;

export const drawer = { title: "Get in touch" } as const;

export const images = {
  logo: "/images/logo-ak.png",
  hero: "/images/hero.jpeg",
  whyChoose: "/images/why-choose.jpeg",
} as const;
