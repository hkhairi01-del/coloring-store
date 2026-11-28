import ProductView from "@/components/ProductView";
import {products} from "@/config/products";
const p=products[0];
export const metadata={title:p.title.en,description:p.description.en,openGraph:{title:p.title.en,description:p.description.en,images:[p.cover]}};
export default function Home(){return <ProductView p={p}/>}
