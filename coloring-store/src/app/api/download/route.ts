import {readFile} from "fs/promises";
import path from "path";
import {stripe} from "@/lib/stripe";
import {getProduct} from "@/config/products";
export const runtime="nodejs";
export async function GET(req:Request){
  const id=new URL(req.url).searchParams.get("session_id")||"";
  try{
    const s=await stripe().checkout.sessions.retrieve(id);       // payment re-verified with Stripe on every download
    const p=getProduct(s.metadata?.slug||"");
    if(s.payment_status!=="paid"||!p?.file||p.format!=="digital")return new Response("Forbidden",{status:403});
    const buf=await readFile(path.join(process.cwd(),"private",path.basename(p.file)));
    return new Response(new Uint8Array(buf),{headers:{"Content-Type":"application/pdf","Content-Disposition":`attachment; filename="${path.basename(p.file)}"`,"Cache-Control":"private, no-store"}});
  }catch{return new Response("Not found",{status:404})}
}
