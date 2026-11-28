import {headers} from "next/headers";
import Landing from "./Landing";
import type {Product} from "@/config/products";
export default async function ProductView({p}:{p:Product}){
  const h=await headers();
  const country=h.get("x-vercel-ip-country")||h.get("cf-ipcountry")||undefined;   // GeoIP from your host/CDN
  const {stripePriceId,file,...pub}=p;void stripePriceId;void file;                 // server-only fields never reach the browser
  const ld={"@context":"https://schema.org","@type":"Product",name:p.title.en,description:p.description.en,image:p.cover,
    offers:{"@type":"Offer",price:p.prices[p.defaultCurrency],priceCurrency:p.defaultCurrency,availability:"https://schema.org/InStock"}};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/><Landing p={pub} country={country}/></>;
}
