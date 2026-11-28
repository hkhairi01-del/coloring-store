import {stripe} from "@/lib/stripe";
export const runtime="nodejs";
export async function POST(req:Request){
  const sig=req.headers.get("stripe-signature");const body=await req.text();   // raw body is required for signature check
  let ev;
  try{ev=stripe().webhooks.constructEvent(body,sig||"",process.env.STRIPE_WEBHOOK_SECRET||"")}
  catch{return new Response("Invalid signature",{status:400})}
  if(ev.type==="checkout.session.completed"||ev.type==="checkout.session.async_payment_succeeded"){
    const s=ev.data.object;
    if(s.payment_status==="paid"){
      // FULFILMENT HOOK: payment is verified here. Add order email / database record (dedupe on s.id, Stripe may retry).
      console.log("PAID",s.id,s.metadata?.productId);
    }
  }
  return new Response("ok");
}
