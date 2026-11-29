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
    id: "new-year-adventure",
    slug: "new-year-adventure",

    title: {
      en: "New Year Adventure – Story & Coloring Book",
      fr: "New Year Adventure – Histoire et livre de coloriage",
      ar: "مغامرة رأس السنة – قصة وكتاب تلوين",
    },

    subtitle: {
      en: "A magical New Year's story with 21 pages of fun for little adventurers",
      fr: "Une histoire magique du Nouvel An avec 21 pages de plaisir pour les petits aventuriers",
      ar: "قصة ساحرة عن رأس السنة مع 21 صفحة ممتعة للأطفال الصغار",
    },

    description: {
      en: "Step into a magical New Year's Eve adventure! In Snowy Square, the celebration is about to begin when something unexpected happens: the giant Clock Tower suddenly freezes, snowflakes stop in mid-air, and the Golden Key becomes the key to saving the celebration. Join the adventure through a charming story and creative coloring activities. Made for children ages 3–7, this digital PDF brings storytelling and creativity together in one fun experience.",

      fr: "Plongez dans une aventure magique du réveillon du Nouvel An ! Sur la place enneigée, la fête est sur le point de commencer lorsqu'un événement inattendu se produit : la grande horloge s'arrête, les flocons restent suspendus dans les airs et la Clé d'Or devient essentielle pour sauver la célébration. Découvrez une histoire captivante accompagnée d'activités de coloriage créatives. Conçu pour les enfants de 3 à 7 ans, ce PDF numérique réunit imagination, lecture et créativité.",

      ar: "استعدوا لخوض مغامرة ساحرة في ليلة رأس السنة! في ساحة الثلوج، كان الجميع ينتظر الاحتفال الكبير، لكن حدث أمر غير متوقع: توقفت ساعة البرج العملاقة، وتجمدت رقاقات الثلج في الهواء، وأصبح المفتاح الذهبي هو الأمل لإنقاذ الاحتفال. انضموا إلى هذه القصة الممتعة واستمتعوا بأنشطة التلوين الإبداعية. كتاب رقمي بصيغة PDF مناسب للأطفال من عمر 3 إلى 7 سنوات، يجمع بين الحكاية والخيال والإبداع.",
    },

    cover: "/books/22.jpg",

    previews: [
      "/books/6.jpg",
      "/books/1.jpg",
      "/books/21.jpg",
    ],

    ageRange: "3–7",
    pageCount: 21,
    format: "digital",
    defaultCurrency: "USD",

    prices: {
      USD: 5.99,
      EUR: 5.49,
      GBP: 4.99,
    },

    stripePriceId:
      process.env.STRIPE_PRICE_ID || "",

    file: "It was 1100 PM on New Year’s Eve in Snowy Square, and everyone was waiting for the big celebration. Suddenly—CLANK! The giant Clock Tower froze, snowflakes stopped in mid-air, and the Golden Key w.pdf",

    includes: [
      {
        en: "A magical New Year's adventure story",
        fr: "Une histoire magique d'aventure du Nouvel An",
        ar: "قصة مغامرة ساحرة عن رأس السنة",
      },
      {
        en: "21 pages of story and coloring fun",
        fr: "21 pages d'histoire et de coloriage",
        ar: "21 صفحة من القصة والتلوين الممتع",
      },
      {
        en: "Digital PDF format for easy access",
        fr: "Format PDF numérique facile à télécharger",
        ar: "ملف PDF رقمي سهل التحميل",
      },
      {
        en: "A creative activity for children ages 3–7",
        fr: "Une activité créative pour les enfants de 3 à 7 ans",
        ar: "نشاط إبداعي للأطفال من عمر 3 إلى 7 سنوات",
      },
      {
        en: "Print the pages at home",
        fr: "Imprimez les pages à la maison",
        ar: "اطبعوا الصفحات في المنزل",
      },
    ],

    faq: [
      {
        q: {
          en: "What is included in this book?",
          fr: "Que contient ce livre ?",
          ar: "ماذا يحتوي هذا الكتاب؟",
        },
        a: {
          en: "New Year Adventure is a digital story and coloring book with 21 pages of New Year's fun for children.",
          fr: "New Year Adventure est un livre numérique qui combine une histoire et des activités de coloriage sur 21 pages.",
          ar: "كتاب New Year Adventure هو كتاب رقمي يجمع بين قصة وأنشطة تلوين ممتعة في 21 صفحة للأطفال.",
        },
      },
      {
        q: {
          en: "How will I receive my book?",
          fr: "Comment vais-je recevoir mon livre ?",
          ar: "كيف سأحصل على الكتاب؟",
        },
        a: {
          en: "After your payment is successfully confirmed, you will be able to access the PDF download.",
          fr: "Après confirmation de votre paiement, vous pourrez accéder au téléchargement du fichier PDF.",
          ar: "بعد تأكيد الدفع بنجاح، ستتمكن من الوصول إلى رابط تحميل ملف PDF.",
        },
      },
      {
        q: {
          en: "Is this a physical book?",
          fr: "S'agit-il d'un livre physique ?",
          ar: "هل هذا كتاب ورقي؟",
        },
        a: {
          en: "No. This is a digital PDF product. No physical book will be shipped.",
          fr: "Non. Il s'agit d'un produit numérique au format PDF. Aucun livre physique ne sera expédié.",
          ar: "لا، هذا منتج رقمي بصيغة PDF، ولن يتم إرسال كتاب ورقي.",
        },
      },
      {
        q: {
          en: "What age is this book suitable for?",
          fr: "À quel âge ce livre convient-il ?",
          ar: "ما العمر المناسب لهذا الكتاب؟",
        },
        a: {
          en: "The book is designed for children ages 3–7.",
          fr: "Ce livre est conçu pour les enfants de 3 à 7 ans.",
          ar: "هذا الكتاب مناسب للأطفال من عمر 3 إلى 7 سنوات.",
        },
      },
      {
        q: {
          en: "Can I print the pages?",
          fr: "Puis-je imprimer les pages ?",
          ar: "هل يمكنني طباعة الصفحات؟",
        },
        a: {
          en: "Yes. You can download the PDF and print its pages at home.",
          fr: "Oui. Vous pouvez télécharger le PDF et imprimer ses pages à la maison.",
          ar: "نعم، يمكنك تحميل ملف PDF وطباعة صفحاته في المنزل.",
        },
      },
    ],

    testimonials: [],
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
