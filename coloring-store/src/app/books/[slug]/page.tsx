import {notFound} from "next/navigation";
import ProductView from "@/components/ProductView";
import {getProduct,products} from "@/config/products";
type Props={params:Promise<{slug:string}>};
export const generateStaticParams=()=>products.map(p=>({slug:p.slug}));
export async function generateMetadata({params}:Props){
  const p=getProduct((await params).slug);if(!p)return {};
  return {title:p.title.en,description:p.description.en,openGraph:{title:p.title.en,description:p.description.en,images:[p.cover]}};
}
export default async function Page({params}:Props){const p=getProduct((await params).slug);if(!p)notFound();return <ProductView p={p}/>}
