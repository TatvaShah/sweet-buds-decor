import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Sweet Buds Decor",
  tagline: "Dreamy balloon and floral event decor in Caledon, serving the GTA.",
  category: "Balloon and floral event decor",
  schemaType: "LocalBusiness",
  area: "Caledon, ON",
  siteUrl: "https://sweet-buds-decor-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Balloon and floral decor in Caledon",
    headline: "Dreamy balloon and floral moments",
    subhead: "Sweet Buds Decor creates dreamy balloon and floral setups for birthdays, baby showers, milestone celebrations and corporate holiday parties across the GTA. Packages start from $450. DM to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/sweetbudsdecor" },
    images: [
      { src: "/images/post-7.jpg", alt: "A navy and green balloon arch with a teddy bear cutout for a baby shower by Sweet Buds Decor", width: 1088, height: 1360 },
      { src: "/images/post-4.jpg", alt: "A racing themed first birthday backdrop with red, black and white balloons by Sweet Buds Decor", width: 3072, height: 4096 },
      { src: "/images/post-16.jpg", alt: "A red backdrop with red, gold and cream balloons and Christmas trees by Sweet Buds Decor", width: 1320, height: 1496 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Balloon and floral backdrops and setups",
    "Packages from $450",
    "Birthdays, baby showers and milestone celebrations",
    "Corporate holiday party decor",
  ],

  about: {
    title: "Welcome to Sweet Buds Decor",
    body: [
      "Sweet Buds Decor creates dreamy balloon and floral moments. Recent setups include a racing themed Fast ONE first birthday, a Polo bear inspired baby shower in plaid, emerald and navy, a black, champagne gold and ivory 18th birthday, and Christmas backdrops for corporate holiday parties.",
      "We are based in Caledon and serve the GTA. Packages start from $450, and our pricing reflects the details. DM to book.",
    ],
    image: { src: "/images/post-7.jpg", alt: "A navy and green balloon arch with a teddy bear cutout for a baby shower by Sweet Buds Decor", width: 1088, height: 1360 },
  },

  menu: {
    label: "Services",
    title: "Decor setups",
    variant: "list",
    showPrices: false,
    priceNote: "Packages from $450. Our pricing reflects the details. DM to book.",
    groups: [
      {
        title: "Event decor",
        items: [
          { name: "Balloon and floral backdrops and setups", description: "Packages from $450." },
          { name: "First birthday setups", description: "Themed first birthdays, such as a racing themed Fast ONE and a Polo bear theme." },
          { name: "Baby showers and baby welcomes", description: "Soft, elegant balloon arches and backdrops for baby showers." },
          { name: "Milestone birthdays", description: "For example an 18th birthday in black, champagne gold and ivory." },
          { name: "Corporate and seasonal decor", description: "Corporate holiday party decor, plus fall and Christmas setups." },
        ],
      },
    ],
    footnote: "Caledon, ON, serving the GTA. DM to book.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-7.jpg", width: 1088, height: 1360, alt: "A navy and green balloon arch with a teddy bear cutout for a baby shower by Sweet Buds Decor", caption: "A Polo bear baby shower", href: "https://www.instagram.com/p/DgZCUvFvY_x/" },
      { src: "/images/post-4.jpg", width: 3072, height: 4096, alt: "A racing themed first birthday backdrop with red, black and white balloons by Sweet Buds Decor", caption: "A Fast ONE first birthday", href: "https://www.instagram.com/p/DgZDgTCv0S_/" },
      { src: "/images/post-5.jpg", width: 1328, height: 1536, alt: "Black and gold balloon columns under chandeliers for an 18th birthday by Sweet Buds Decor", caption: "A black and gold 18th", href: "https://www.instagram.com/p/DgZDKFDvVYf/" },
      { src: "/images/post-6.jpg", width: 1328, height: 1424, alt: "Christmas themed balloon decor with gold and black accents by Sweet Buds Decor", caption: "A Christmas setup", href: "https://www.instagram.com/p/DgZC6jLPrqq/" },
      { src: "/images/post-16.jpg", width: 1320, height: 1496, alt: "A red backdrop with red, gold and cream balloons and Christmas trees by Sweet Buds Decor", caption: "Baby, it's cold outside", href: "https://www.instagram.com/p/Df-952MG2v-/" },
      { src: "/images/post-11.jpg", width: 1320, height: 1360, alt: "A fall baby shower backdrop with peach, orange and gold balloons by Sweet Buds Decor", caption: "A fall baby shower", href: "https://www.instagram.com/p/DgGjX5Im6zy/" },
      { src: "/images/post-9.jpg", width: 1088, height: 1408, alt: "A navy and green balloon arch with teddy bear details by Sweet Buds Decor", caption: "A teddy bear balloon arch", href: "https://www.instagram.com/p/DgZCIjCvRIx/" },
      { src: "/images/post-15.jpg", width: 1320, height: 1760, alt: "Red, gold and cream balloons with pearls by Sweet Buds Decor", caption: "Red and gold balloons", href: "https://www.instagram.com/p/Df-9_3CG-gi/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "sweetbudsdecor",
    embeds: ["https://www.instagram.com/p/DgZCUvFvY_x/", "https://www.instagram.com/p/DgZDgTCv0S_/", "https://www.instagram.com/p/Df-952MG2v-/"],
  },

  order: {
    label: "How to book",
    title: "Book your decor",
    intro: "DM to book. Packages start from $450, and our pricing reflects the details. Sweet Buds Decor is based in Caledon and serves the GTA.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Sweet Buds Decor! I would like to book decor for an event.\nEvent date:\nEvent type:\nVenue:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/sweetbudsdecor" },
    ],
    note: "Caledon, ON, serving the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM us on Instagram to book." },
    { q: "How much do packages cost?", a: "Packages start from $450, and our pricing reflects the details." },
    { q: "Where do you set up?", a: "We are based in Caledon and serve the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Caledon, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/sweetbudsdecor/" },
    ],
  },

  seo: {
    title: "Sweet Buds Decor | Balloon and floral event decor in Caledon",
    description: "Dreamy balloon and floral event decor in Caledon, serving the GTA. Birthdays, baby showers, milestone celebrations and corporate holiday parties. Packages from $450. DM to book.",
    keywords: ["Sweet Buds Decor", "balloon decor Caledon", "event decor GTA", "baby shower decor GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
