import Stripe from "stripe";
let c:Stripe|null=null;
export function stripe(){
  if(!process.env.STRIPE_SECRET_KEY)throw new Error("STRIPE_SECRET_KEY is not set");
  return c??=new Stripe(process.env.STRIPE_SECRET_KEY);
}
