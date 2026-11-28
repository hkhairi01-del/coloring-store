import "./globals.css";
import type {Metadata} from "next";
import {Fraunces,DM_Sans,Cairo} from "next/font/google";
const d=Fraunces({subsets:["latin"],variable:"--f-display"});
const s=DM_Sans({subsets:["latin"],variable:"--f-sans"});
const c=Cairo({subsets:["arabic"],variable:"--f-ar"});
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000")};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en" suppressHydrationWarning className={`${d.variable} ${s.variable} ${c.variable}`}><body className="overflow-x-hidden bg-cream font-sans text-ink antialiased">{children}</body></html>;
}
