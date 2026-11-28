import {stripe} from "@/lib/stripe";
import {getProduct} from "@/config/products";
import T from "@/components/T";
export default async function Success({searchParams}:{searchParams:Promise<{session_id?:string}>}){
  const {session_id}=await searchParams;let paid=false,slug="";
  if(session_id){try{const s=await stripe().checkout.sessions.retrieve(session_id);paid=s.payment_status==="paid";slug=s.metadata?.slug||""}catch{}}
  const p=getProduct(slug);
  return <main className="mx-auto grid min-h-screen max-w-xl place-items-center px-6 text-center"><div>
    <h1 className="font-display text-4xl">{paid?<T k="paidTitle"/>:<T k="unconfirmed"/>}</h1>
    {paid&&p?.format==="digital"&&<a href={`/api/download?session_id=${session_id}`} className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-cream"><T k="download"/></a>}
    <a href="/" className="mt-6 block underline"><T k="back"/></a></div></main>;
}
