export const RTL=["ar"];
export const LABELS:Record<string,string>={en:"English",fr:"Français",ar:"العربية"};
// Language hint from GeoIP country (secondary signal only).
const GEO:Record<string,string>={FR:"fr",BE:"fr",MC:"fr",MA:"ar",DZ:"ar",TN:"ar",EG:"ar",SA:"ar",AE:"ar",JO:"ar",LB:"ar",QA:"ar",KW:"ar"};
const en={announce:"Instant digital download once your payment is confirmed",shop:"Shop",about:"About",faq:"FAQ",contact:"Contact",
heroTitle:"Hours of calm, creative play, away from the screen",heroSub:"Beautifully drawn pages your child will love to colour, one happy afternoon at a time.",
buy:"Get Your Coloring Book",explore:"Explore Inside",benefitsTitle:"Made for happy playtime",b1:"Creative activities",b2:"Screen-free fun",b3:"Room for imagination",b4:"Age-appropriate pages",
insideTitle:"A peek inside",detailsTitle:"Book details",age:"Ages",pages:"Pages",format:"Format",digital:"Digital PDF",physical:"Printed book",includes:"What's included",
offerUntil:"Offer ends",chargedIn:"You will be charged in",faqTitle:"Questions, answered",lovesTitle:"What parents say",finalTitle:"Ready for the first page?",finalSub:"Secure checkout powered by Stripe.",
privacy:"Privacy Policy",terms:"Terms",refund:"Refund Policy",delivery:"Delivery",error:"Something went wrong. Please try again.",
paidTitle:"Payment confirmed. Thank you!",download:"Download your book",unconfirmed:"We could not confirm your payment yet.",cancelTitle:"Payment cancelled. You were not charged.",back:"Back to the book"};
const fr:typeof en={announce:"Téléchargement numérique immédiat après confirmation du paiement",shop:"Boutique",about:"À propos",faq:"FAQ",contact:"Contact",
heroTitle:"Des heures de créativité sereine, loin des écrans",heroSub:"Des pages joliment dessinées que votre enfant adorera colorier, un après-midi à la fois.",
buy:"Obtenir mon livre de coloriage",explore:"Feuilleter",benefitsTitle:"Pensé pour jouer sereinement",b1:"Activités créatives",b2:"Des loisirs sans écran",b3:"De la place à l'imagination",b4:"Pages adaptées à l'âge",
insideTitle:"Un aperçu de l'intérieur",detailsTitle:"Détails du livre",age:"Âge",pages:"Pages",format:"Format",digital:"PDF numérique",physical:"Livre imprimé",includes:"Contenu",
offerUntil:"Offre valable jusqu'au",chargedIn:"Vous serez débité en",faqTitle:"Vos questions",lovesTitle:"Ce que disent les parents",finalTitle:"Prêt pour la première page ?",finalSub:"Paiement sécurisé par Stripe.",
privacy:"Politique de confidentialité",terms:"Conditions générales",refund:"Politique de remboursement",delivery:"Livraison",error:"Une erreur est survenue. Veuillez réessayer.",
paidTitle:"Paiement confirmé. Merci !",download:"Télécharger votre livre",unconfirmed:"Nous n'avons pas encore pu confirmer votre paiement.",cancelTitle:"Paiement annulé. Vous n'avez pas été débité.",back:"Retour au livre"};
const ar:typeof en={announce:"تحميل رقمي فوري بعد تأكيد الدفع",shop:"المتجر",about:"من نحن",faq:"الأسئلة الشائعة",contact:"اتصل بنا",
heroTitle:"ساعات من المرح الإبداعي الهادئ بعيدًا عن الشاشات",heroSub:"صفحات مرسومة بعناية يحب طفلك تلوينها، بعد ظهر سعيد تلو الآخر.",
buy:"احصل على كتاب التلوين",explore:"تصفّح الداخل",benefitsTitle:"صُمّم لأوقات لعب سعيدة",b1:"أنشطة إبداعية",b2:"متعة بلا شاشات",b3:"مساحة للخيال",b4:"صفحات مناسبة للعمر",
insideTitle:"نظرة على الداخل",detailsTitle:"تفاصيل الكتاب",age:"العمر",pages:"الصفحات",format:"الصيغة",digital:"ملف PDF رقمي",physical:"كتاب مطبوع",includes:"ما يتضمنه",
offerUntil:"ينتهي العرض في",chargedIn:"سيتم الخصم بعملة",faqTitle:"أسئلة وأجوبة",lovesTitle:"آراء الأهل",finalTitle:"جاهز للصفحة الأولى؟",finalSub:"دفع آمن عبر Stripe.",
privacy:"سياسة الخصوصية",terms:"الشروط والأحكام",refund:"سياسة الاسترداد",delivery:"التسليم",error:"حدث خطأ ما. يرجى المحاولة مرة أخرى.",
paidTitle:"تم تأكيد الدفع. شكرًا لك!",download:"حمّل كتابك",unconfirmed:"لم نتمكن من تأكيد الدفع بعد.",cancelTitle:"تم إلغاء الدفع. لم يتم خصم أي مبلغ.",back:"العودة إلى الكتاب"};
export const dict:Record<string,typeof en>={en,fr,ar};
export const READY=Object.keys(dict);
export const tr=(l:string,k:string)=>(dict[l] as Record<string,string>)?.[k]??(en as Record<string,string>)[k]??k;
// 1) saved choice  2) navigator.languages  3) GeoIP country hint  4) English
export function detect(country?:string){
  try{const s=localStorage.getItem("lang");if(s&&READY.includes(s))return s}catch{}
  for(const x of navigator.languages||[navigator.language]){const b=x.toLowerCase().split("-")[0];if(READY.includes(b))return b}
  return (country&&GEO[country.toUpperCase()])||"en";
}
