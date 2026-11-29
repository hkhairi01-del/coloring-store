
export type L = Partial<Record<string, string>>;

export const pick = (v: L, l: string) =>
  v[l] ?? v.en ?? "";

export const site = {
  brand: "Little Hues",
  email: "hello@yourdomain.com",

  social: {
    Instagram: "https://instagram.com/yourbrand",
  } as Record<string, string>,

  policies: {
    privacy: "/policies/privacy",
    terms: "/policies/terms",
    refund: "/policies/refund",
    delivery: "/policies/delivery",
  },
};

export type Product = {
  id: string;
  slug: string;
  title: L;
  subtitle: L;
  description: L;
  cover: string;
  previews: string[];
  ageRange: string;
  pageCount: number;
  format: "digital" | "physical";
  defaultCurrency: string;
  prices: Record<string, number>;
  stripePriceId: string;
  file?: string;
  includes: L[];
  faq: { q: L; a: L }[];
  testimonials: { name: string; text: L }[];
  offer?: {
    original: Record<string, number>;
    endsAt: string;
  };
  shipCountries?: string[];
};

export type PublicProduct = Omit<
  Product,
  "stripePriceId" | "file"
>;

const CUR: Record<string, string> = {
  US: "USD",
  CA: "CAD",
  GB: "GBP",

  FR: "EUR",
  DE: "EUR",
  ES: "EUR",
  IT: "EUR",
  NL: "EUR",
  PT: "EUR",
  BE: "EUR",
  IE: "EUR",
  AT: "EUR",
  FI: "EUR",
  GR: "EUR",
  LU: "EUR",
};

export function pickCurrency(
  p: {
    prices: Record<string, number>;
    defaultCurrency: string;
  },
  country?: string
) {
  const countryCode = country?.toUpperCase();
  const currency = countryCode
    ? CUR[countryCode]
    : undefined;

  return currency &&
    Object.prototype.hasOwnProperty.call(p.prices, currency)
    ? currency
    : p.defaultCurrency;
}

export const products: Product[] = [
  {
    id: "wild-friends",
    slug: "wild-friends",

    title: {
      en: "Wild Friends Coloring Book",
      fr: "Wild Friends – Livre de Coloriage",
      ar: "كتاب تلوين الأصدقاء البرّيين",
    },

    subtitle: {
      en: "40 adorable animal coloring pages for little artists",
      fr: "40 adorables pages de coloriage pour les petits artistes",
      ar: "40 صفحة ممتعة لتلوين الحيوانات للأطفال الصغار",
    },

    description: {
      en: "Make screen-free moments more creative with Wild Friends! This delightful animal coloring book features 40 printable pages filled with friendly animal illustrations and clear, bold outlines. Designed for little hands, it gives children ages 3–7 a fun way to explore colors, express their creativity and enjoy imaginative activities at home. Download your PDF and start coloring whenever you like.",

      fr: "Transformez les moments sans écran en instants créatifs avec Wild Friends ! Ce livre de coloriage propose 40 pages imprimables remplies d'adorables animaux et de contours bien visibles. Conçu pour les petites mains, il invite les enfants de 3 à 7 ans à découvrir les couleurs, développer leur créativité et profiter d'activités amusantes à la maison. Téléchargez votre PDF et commencez à colorier quand vous le souhaitez.",

      ar: "اجعلوا أوقات الأطفال بعيداً عن الشاشات أكثر متعة وإبداعاً مع كتاب Wild Friends! يضم هذا الكتاب 40 صفحة قابلة للطباعة، مليئة برسومات الحيوانات اللطيفة والخطوط الواضحة. صُمم للأطفال من عمر 3 إلى 7 سنوات ليستمتعوا بالألوان والتعبير عن خيالهم وقضاء أوقات إبداعية في المنزل. حمّلوا ملف PDF وابدؤوا التلوين في أي وقت.",
    },

    cover: "/books/22.jpg",

    previews: [
      "/books/6.jpg",
      "/books/1.jpg",
      "/books/21.jpg",
    ],

    ageRange: "3–7",
    pageCount: 40,

    format: "digital",

    defaultCurrency: "USD",

    prices: {
      USD: 9.99,
      EUR: 8.99,
      GBP: 7.99,
    },

    stripePriceId:
      process.env.STRIPE_PRICE_ID || "",

    file: "wild-friends.pdf",

    includes: [
      {
        en: "40 adorable printable animal coloring pages",
        fr: "40 adorables pages de coloriage d'animaux à imprimer",
        ar: "40 صفحة تلوين للحيوانات قابلة للطباعة",
      },
      {
        en: "Instant PDF download after confirmed payment",
        fr: "Téléchargement PDF après confirmation du paiement",
        ar: "تحميل ملف PDF بعد تأكيد الدفع",
      },
      {
        en: "Print at home whenever you want",
        fr: "Imprimez à la maison quand vous le souhaitez",
        ar: "اطبع الصفحات في المنزل وقتما تشاء",
      },
      {
        en: "A fun screen-free activity for children",
        fr: "Une activité amusante sans écran pour les enfants",
        ar: "نشاط ممتع للأطفال بعيداً عن الشاشات",
      },
    ],

    faq: [
      {
        q: {
          en: "How will I receive my coloring book?",
          fr: "Comment vais-je recevoir mon livre ?",
          ar: "كيف سأحصل على كتاب التلوين؟",
        },

        a: {
          en: "Your coloring book is a digital PDF. Once your payment is confirmed, you will receive access to a download link on the confirmation page.",
          fr: "Votre livre est un fichier PDF numérique. Dès que votre paiement est confirmé, vous aurez accès à un lien de téléchargement sur la page de confirmation.",
          ar: "كتاب التلوين عبارة عن ملف PDF رقمي. بعد تأكيد الدفع، ستحصل على رابط التحميل في صفحة تأكيد الطلب.",
        },
      },

      {
        q: {
          en: "Is this a physical book?",
          fr: "S'agit-il d'un livre physique ?",
          ar: "هل هذا كتاب ورقي يتم توصيله؟",
        },

        a: {
          en: "No. This is a digital product. No physical book will be shipped. You can download the PDF and print the pages at home.",
          fr: "Non. Il s'agit d'un produit numérique. Aucun livre physique ne sera expédié. Vous pouvez télécharger le PDF et imprimer les pages chez vous.",
          ar: "لا، هذا منتج رقمي وليس كتاباً ورقياً. لن يتم إرسال أي منتج عبر التوصيل. يمكنك تحميل ملف PDF وطباعة الصفحات في المنزل.",
        },
      },

      {
        q: {
          en: "What age is this book suitable for?",
          fr: "À partir de quel âge ce livre est-il adapté ?",
          ar: "ما العمر المناسب لهذا الكتاب؟",
        },

        a: {
          en: "Wild Friends is designed for children ages 3–7, with friendly animal illustrations and clear outlines.",
          fr: "Wild Friends est conçu pour les enfants de 3 à 7 ans, avec des illustrations d'animaux et des contours bien visibles.",
          ar: "كتاب Wild Friends مناسب للأطفال من عمر 3 إلى 7 سنوات، ويتميز برسومات حيوانات لطيفة وخطوط واضحة.",
        },
      },

      {
        q: {
          en: "How many pages are included?",
          fr: "Combien de pages sont incluses ?",
          ar: "كم عدد الصفحات الموجودة؟",
        },

        a: {
          en: "The book includes 40 printable coloring pages.",
          fr: "Le livre comprend 40 pages de coloriage à imprimer.",
          ar: "يحتوي الكتاب على 40 صفحة تلوين قابلة للطباعة.",
        },
      },

      {
        q: {
          en: "Can I print the pages at home?",
          fr: "Puis-je imprimer les pages chez moi ?",
          ar: "هل يمكنني طباعة الصفحات في المنزل؟",
        },

        a: {
          en: "Yes! Download the PDF and print the pages using standard A4 or US Letter paper.",
          fr: "Oui ! Téléchargez le PDF et imprimez les pages sur du papier A4 ou Letter standard.",
          ar: "نعم! حمّل ملف PDF واطبع الصفحات باستخدام ورق A4 أو US Letter العادي.",
        },
      },
    ],

    // Keep this empty until you have genuine customer reviews.
    testimonials: [],

    // Add an offer only when a real promotion is active.
    // The displayed price must match the actual Stripe price.
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
