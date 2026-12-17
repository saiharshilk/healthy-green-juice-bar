/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit names, hours, links, menu, reviews and copy in this file.
 *  Components read from it; you should never need to touch them.
 * ─────────────────────────────────────────────────────────────
 */

export type DayKey = "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";
/** 24-hour "HH:MM" strings in New York time. `null` = closed that day. */
export type DayHours = { open: string; close: string } | null;

/** A single price, or a price per size (keys must match `sizes`). */
export type Price = number | Record<string, number>;

export type CategoryId = "remedies" | "smoothies" | "protein" | "bowls";

export type MenuItem = {
  id: string;
  category: CategoryId;
  name: string;
  /** Leave empty when we don't know. Never guess ingredients. */
  ingredients: string[];
  /** Açaí bowls only. */
  toppings?: string[];
  sizes?: string[];
  price?: Price;
};

export type Review = {
  name: string;
  /** Quote EXACTLY as written on Google. Do not edit. */
  quote: string;
};

export const site = {
  name: "Healthy Green Juice Bar",
  shortName: "Healthy Green",
  tagline: "Blended fresh in the Financial District",
  /** Final production URL. Used for SEO / Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://healthygreenjuicebar.com", // TODO set real domain

  phone: { display: "(646) 438-9048", tel: "+16464389048" },

  address: {
    street: "30 John St",
    city: "New York",
    region: "NY",
    postalCode: "10038",
    country: "US",
    corner: "Corner of John & Nassau",
    transit: "3 blocks from Fulton St station",
    neighborhood: "Financial District",
  },

  geo: { lat: 40.7095579, lng: -74.0086289 },

  rating: { value: 4.8, count: 213, source: "Google" },

  priceRange: "$",
  pricePerPerson: "$1–10 per person",

  services: ["To go", "No-contact delivery", "Cash preferred"],
  paymentNote: "Cash preferred, cards accepted",
  paymentAccepted: "Cash, Credit Card",
  milkOptions: ["almond", "oat", "skim"],

  timezone: "America/New_York",

  // TODO confirm with owner.
  // Google says it opens at 8 AM; one listing shows Mon–Tue 8 AM–6 PM.
  // Every other day below is an assumption until the owner confirms.
  hours: {
    mon: { open: "08:00", close: "18:00" },
    tue: { open: "08:00", close: "18:00" },
    wed: { open: "08:00", close: "18:00" },
    thu: { open: "08:00", close: "18:00" },
    fri: { open: "08:00", close: "18:00" },
    sat: { open: "08:00", close: "18:00" },
    sun: { open: "08:00", close: "18:00" },
  } satisfies Record<DayKey, DayHours>,

  links: {
    /** Leave empty and every "Order" button calls the shop instead. */
    orderOnlineUrl: "", // TODO add online ordering link
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Healthy+Green+Juice+Bar%2C+30+John+St%2C+New+York%2C+NY+10038",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Healthy+Green+Juice+Bar%2C+30+John+St%2C+New+York%2C+NY+10038",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Healthy%20Green%20Juice%20Bar%2C%2030%20John%20St%2C%20New%20York%2C%20NY%2010038&z=17&output=embed",
    /** Entries with an empty url are hidden. */
    deliveryUrls: [
      { label: "Uber Eats", url: "" }, // TODO
      { label: "DoorDash", url: "" }, // TODO
      { label: "Grubhub", url: "" }, // TODO
    ],
  },

  /** Flip to true once the owner confirms the prices below. */
  showPrices: false,

  ticker: [
    "MEAN GREEN",
    "ALMOND BLISS",
    "PINK COLADA",
    "COLD BUSTER",
    "MIGHTY MANGO",
    "KIWI DELIGHT",
  ],

  hero: {
    headline: "Your daily remedy, on John Street.",
    subline:
      "Fresh juices, smoothies and açaí bowls, blended to order in the Financial District. Grab it and go.",
    primaryCta: "Order Ahead",
    secondaryCta: "Get Directions",
  },

  stickers: ["4.8★ Google", "Cash preferred", "To go only", "Under $10"],

  popularPicks: {
    heading: "What John Street orders",
    intro: "New here? Start with one of these four.",
    items: [
      {
        menuId: "almond-bliss",
        image: "pickAlmondBliss",
        blurb:
          "Açaí blended with banana, blueberry and almond butter, then piled with kiwi, mango, pineapple, almonds and granola.",
      },
      {
        menuId: "mean-green-shake",
        image: "pickMeanGreen",
        blurb: "The green one, blended while you wait.",
      },
      {
        menuId: "pink-colada",
        image: "pickPinkColada",
        blurb: "Pineapple, banana and raspberry. One regular ordered two in a single day.",
      },
      {
        menuId: "nutella-bowl",
        image: "pickNutellaBowl",
        blurb: "The Nutella bowl. Exactly what it sounds like.",
      },
    ],
  },

  remedies: {
    heading: "The Remedies",
    intro:
      "Fresh juices pressed to order, numbered like the old counter labels. Ask for 12, 16 or 20 oz.",
  },

  menu: {
    heading: "The full menu",
    intro: "Everything is made to order. Swap in almond, oat or skim milk on any shake.",
    categories: [
      { id: "remedies", label: "Remedies", note: "Fresh juices. 12, 16 or 20 oz." },
      {
        id: "smoothies",
        label: "Shakes & Smoothies",
        note: "Made with your choice of frozen yogurt, skim milk or plain yogurt. Almond and oat milk available.",
      },
      { id: "protein", label: "Protein Shakes", note: "24 oz." },
      { id: "bowls", label: "Açaí Bowls", note: "Organic açaí, topped to order." },
    ] satisfies { id: CategoryId; label: string; note: string }[],

    // Prices come from an old third-party menu. TODO confirm every price with owner.
    items: [
      // ── Remedies (fresh juices)
      {
        id: "the-green",
        category: "remedies",
        name: "The Green",
        ingredients: ["kale", "spinach", "apple", "ginger", "cucumber", "celery"],
        sizes: ["20 oz"],
        price: 8.95, // TODO confirm
      },
      {
        id: "cold-buster",
        category: "remedies",
        name: "Cold Buster",
        ingredients: ["orange", "lemon", "grapefruit", "pineapple", "spinach", "ginger"],
        sizes: ["20 oz"],
        price: 8.95, // TODO confirm
      },
      {
        id: "acidic-stomach-juice",
        category: "remedies",
        name: "Acidic Stomach Juice",
        ingredients: ["carrot", "beet", "cucumber"],
        sizes: ["12 oz", "16 oz", "20 oz"],
        price: { "12 oz": 5.45, "16 oz": 6.95, "20 oz": 7.95 }, // TODO confirm
      },
      {
        id: "anemia-juice",
        category: "remedies",
        name: "Anemia Juice",
        ingredients: ["carrot", "spinach", "kale", "beet"],
        sizes: ["12 oz", "16 oz", "20 oz"],
        price: { "12 oz": 5.45, "16 oz": 6.95, "20 oz": 7.95 }, // TODO confirm
      },

      // ── Shakes & Smoothies
      {
        id: "mighty-mango",
        category: "smoothies",
        name: "Mighty Mango",
        ingredients: [],
        sizes: ["12 oz", "16 oz", "20 oz"],
        price: { "12 oz": 5.45, "16 oz": 6.95, "20 oz": 7.95 }, // TODO confirm
      },
      {
        id: "kiwi-delight",
        category: "smoothies",
        name: "Kiwi Delight",
        ingredients: ["kiwi", "strawberry", "banana"],
        sizes: ["12 oz", "16 oz", "20 oz"],
        price: { "12 oz": 5.45, "16 oz": 6.95, "20 oz": 7.95 }, // TODO confirm
      },
      {
        id: "pink-colada",
        category: "smoothies",
        name: "Pink Colada",
        ingredients: ["pineapple", "banana", "raspberry"],
        sizes: ["12 oz", "16 oz", "20 oz"],
        price: { "12 oz": 5.45, "16 oz": 6.95, "20 oz": 7.95 }, // TODO confirm
      },
      {
        id: "mean-green-shake",
        category: "smoothies",
        name: "Mean Green Shake",
        ingredients: [],
        sizes: ["12 oz", "16 oz", "20 oz"],
        price: { "12 oz": 5.45, "16 oz": 6.95, "20 oz": 7.95 }, // TODO confirm
      },

      // ── Protein Shakes
      {
        id: "classic-shake",
        category: "protein",
        name: "The Classic Shake",
        ingredients: ["banana", "fat-free frozen yogurt", "vanilla whey protein", "skim milk"],
        sizes: ["24 oz"],
        price: 8.95, // TODO confirm
      },
      {
        id: "lean-muscle-shake",
        category: "protein",
        name: "Lean Muscle Shake",
        ingredients: ["lean body protein", "banana", "blueberry", "peanut butter", "skim milk"],
        sizes: ["24 oz"],
        price: 8.95, // TODO confirm
      },

      // ── Açaí Bowls
      {
        id: "berry-bowl",
        category: "bowls",
        name: "Berry Bowl",
        ingredients: ["organic açaí", "banana", "strawberry", "blueberry", "almond milk"],
        toppings: ["strawberry", "banana", "blueberry", "granola"],
        price: 9.95, // TODO confirm
      },
      {
        id: "almond-bliss",
        category: "bowls",
        name: "Almond Bliss",
        ingredients: ["organic açaí", "banana", "blueberry", "almond butter", "almond milk"],
        toppings: ["kiwi", "mango", "pineapple", "almonds", "granola"],
        price: 11.95, // TODO confirm
      },
      {
        id: "nutella-bowl",
        category: "bowls",
        name: "Nutella Bowl",
        ingredients: [],
      },
    ] satisfies MenuItem[] as MenuItem[],
  },

  howItWorks: {
    heading: "Fifteen-minute break? Plenty.",
    steps: [
      { title: "Order", body: "At the counter, or ahead online." },
      { title: "Blended fresh", body: "Made to order in a few minutes." },
      { title: "Grab it and go", body: "No seating, everything to go. Cash preferred, cards OK." },
    ],
  },

  reviews: {
    heading: "Prescribed by the neighborhood",
    intro: "4.8 stars from 213 reviews on Google. A few, word for word:",
    items: [
      {
        name: "Bill",
        quote:
          "Fresh and well-made smoothies & açaí bowls in a compact storefront. The staff is welcoming and efficient.",
      },
      {
        name: "Jacqueline",
        quote:
          "Honestly the pink colada (pineapple, banana and raspberry) was so good that I ordered 2 in one day lol. They have so many options and the fruits are definitely fresh.",
      },
      {
        name: "Ella",
        quote:
          "Amazing and quick service. Diverse açaí bowl options that are huge portions for the price.",
      },
    ] satisfies Review[],
  },

  findUs: {
    heading: "Find the counter",
    intro: "A small storefront with a big menu, right on the corner of John and Nassau.",
  },

  /**
   * Photo slots. Drop a file into /public/images/<file> and it replaces the
   * illustrated fallback automatically on the next build. Ratios are width:height.
   */
  images: {
    heroBottle: { file: "hero-bottle.jpg", ratio: "4:5", alt: "A fresh green juice from Healthy Green Juice Bar" },
    heroBowl: { file: "hero-bowl.jpg", ratio: "1:1", alt: "An açaí bowl topped with fresh fruit and granola" },
    pickAlmondBliss: { file: "pick-almond-bliss.jpg", ratio: "4:5", alt: "Almond Bliss açaí bowl" },
    pickMeanGreen: { file: "pick-mean-green.jpg", ratio: "4:5", alt: "Mean Green Shake" },
    pickPinkColada: { file: "pick-pink-colada.jpg", ratio: "4:5", alt: "Pink Colada smoothie" },
    pickNutellaBowl: { file: "pick-nutella-bowl.jpg", ratio: "4:5", alt: "Nutella bowl" },
    storefront: { file: "storefront.jpg", ratio: "3:2", alt: "The Healthy Green Juice Bar storefront on John Street" },
  },

  footer: {
    credit: "Website concept by Sai Konchada · Design sample, not the official website",
  },
};

export type ImageSlotKey = keyof typeof site.images;

// ── Small helpers derived from content ──────────────────────────
export const orderHref = site.links.orderOnlineUrl || `tel:${site.phone.tel}`;
export const orderIsExternal = Boolean(site.links.orderOnlineUrl);
export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
export const getItem = (id: string) => site.menu.items.find((i) => i.id === id);
