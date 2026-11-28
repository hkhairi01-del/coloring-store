export type L=Partial<Record<string,string>>;           // {en:"…",fr:"…"}; missing language falls back to en
export const pick=(v:L,l:string)=>v[l]??v.en??"";
export const site={brand:"Little Hues",email:"hello@yourdomain.com",
  social:{Instagram:"https://instagram.com/yourbrand"} as Record<string,string>,
  policies:{privacy:"/policies/privacy",terms:"/policies/terms",refund:"/policies/refund",delivery:"/policies/delivery"}};
export type Product={id:string;slug:string;title:L;subtitle:L;description:L;cover:string;previews:string[];ageRange:string;pageCount:number;
  format:"digital"|"physical";defaultCurrency:string;
  prices:Record<string,number>;            // major units; MUST equal the Stripe Price's amount per currency (currency_options)
  stripePriceId:string;file?:string;       // file = name of a PDF inside /private (digital only)
  includes:L[];faq:{q:L;a:L}[];testimonials:{name:string;text:L}[];   // testimonials: real ones only; [] hides the section
  offer?:{original:Record<string,number>;endsAt:string};               // endsAt "YYYY-MM-DD"; shows the date, never a fake timer
  shipCountries?:string[]};
export type PublicProduct=Omit<Product,"stripePriceId"|"file">;
const CUR:Record<string,string>={US:"USD",CA:"CAD",GB:"GBP",FR:"EUR",DE:"EUR",ES:"EUR",IT:"EUR",NL:"EUR",PT:"EUR",BE:"EUR",IE:"EUR",AT:"EUR"};
export function pickCurrency(p:{prices:Record<string,number>;defaultCurrency:string},country?:string){
  const c=country&&CUR[country.toUpperCase()];return c&&Object.hasOwn(p.prices,c)?c:p.defaultCurrency;
}
export const products:Product[]=[{
  id:"wild-friends",slug:"wild-friends",
  title:{en:"Wild Friends Coloring Book",fr:"Wild Friends, livre de coloriage",ar:"كتاب تلوين الأصدقاء البرّيين"},
  subtitle:{en:"40 animal pages to colour",fr:"40 pages d'animaux à colorier",ar:"٤٠ صفحة حيوانات للتلوين"},
  description:{en:"A friendly collection of animal scenes with bold outlines, easy for small hands to colour.",fr:"Une collection d'animaux au trait épais, facile à colorier pour les petites mains.",ar:"مجموعة ودّية من مشاهد الحيوانات بخطوط واضحة يسهل على الأيدي الصغيرة تلوينها."},
  cover:"/books/cover.svg",previews:["/books/p1.svg","/books/p2.svg","/books/p3.svg"],
  ageRange:"3–7",pageCount:40,format:"digital",defaultCurrency:"USD",
  prices:{USD:9.99,EUR:8.99,GBP:7.99},stripePriceId:process.env.STRIPE_PRICE_ID||"price_REPLACE_ME",file:"wild-friends.pdf",
  includes:[{en:"40 printable pages (PDF)",fr:"40 pages imprimables (PDF)",ar:"٤٠ صفحة قابلة للطباعة (PDF)"},{en:"Print as many times as you like at home",fr:"Imprimez-le autant de fois que vous voulez",ar:"اطبعه في المنزل عدد المرات التي تريد"}],
  faq:[{q:{en:"How do I receive the book?",fr:"Comment recevoir le livre ?",ar:"كيف أستلم الكتاب؟"},a:{en:"Right after your payment is confirmed you get a download link on the confirmation page.",fr:"Dès la confirmation du paiement, un lien de téléchargement s'affiche sur la page de confirmation.",ar:"بعد تأكيد الدفع مباشرة يظهر رابط التحميل في صفحة التأكيد."}},
  {q:{en:"Which paper should I use?",fr:"Quel papier utiliser ?",ar:"أي ورق أستخدم؟"},a:{en:"Standard A4 or Letter paper works well for crayons and coloured pencils.",fr:"Le papier A4 ou Letter standard convient bien aux crayons de couleur.",ar:"يناسب ورق A4 أو Letter العادي أقلام التلوين الشمعية والخشبية."}}],
  testimonials:[],
  // offer:{original:{USD:14.99,EUR:13.49,GBP:11.99},endsAt:"2027-01-31"},   // price above must be the discounted Stripe price
}];
export const getProduct=(slug:string)=>products.find(p=>p.slug===slug);
