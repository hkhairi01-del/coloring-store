import {NextResponse} from "next/server";
import {stripe} from "@/lib/stripe";
import {getProduct} from "@/config/products";
export const runtime="nodejs";
export async function POST(req:Request){
  try{
    const {slug,currency}=await req.json();
    const p=getProduct(String(slug));                       // price comes from SERVER config, never from the browser
    if(!p)return NextResponse.json({error:"not_found"},{status:404});
    const cur=Object.hasOwn(p.prices,String(currency))?String(currency):p.defaultCurrency;
    const site=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";
    const s=await stripe().checkout.sessions.create({
      mode:"payment",line_items:[{price:p.stripePriceId,quantity:1}],currency:cur.toLowerCase(),
      success_url:`${site}/success?session_id={CHECKOUT_SESSION_ID}`,cancel_url:`${site}/cancel?slug=${p.slug}`,
      metadata:{productId:p.id,slug:p.slug},
      ...(p.format==="physical"?{shipping_address_collection:{allowed_countries:(p.shipCountries??["US","CA","GB","FR","DE","ES","IT","NL"]) as never}}:{}),
    });
    return NextResponse.json({url:s.url});
  }catch(e){console.error("checkout",e instanceof Error?e.message:e);return NextResponse.json({error:"checkout_failed"},{status:500})}
}
