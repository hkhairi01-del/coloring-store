"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
import {motion} from "framer-motion";
import {Palette,MonitorOff,Sparkles,Smile,ChevronDown,X} from "lucide-react";
import {PublicProduct,site,pick,pickCurrency} from "@/config/products";
import {useLang} from "@/lib/use-lang";
import {tr,READY,LABELS} from "@/lib/i18n";
const btn="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 font-medium text-cream transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60";
const btn2="inline-flex items-center justify-center rounded-full border border-ink/25 px-7 py-3.5 font-medium transition hover:bg-ink/5";
const float=["-start-10 top-4 w-28 -rotate-6","-end-8 top-1/3 w-32 rotate-6","start-2 -bottom-6 w-28 rotate-3"];
export default function Landing({p,country}:{p:PublicProduct;country?:string}){
  const [l,setL]=useLang(country);const t=(k:string)=>tr(l,k);
  const [zoom,setZoom]=useState<string|null>(null);const [big,setBig]=useState(false);
  const [busy,setBusy]=useState(false);const [err,setErr]=useState("");
  useEffect(()=>{const h=(e:KeyboardEvent)=>e.key==="Escape"&&setZoom(null);addEventListener("keydown",h);return()=>removeEventListener("keydown",h)},[]);
  const cur=pickCurrency(p,country);
  const money=(n:number)=>new Intl.NumberFormat(l,{style:"currency",currency:cur}).format(n);
  const offer=p.offer&&new Date(p.offer.endsAt)>new Date()?p.offer:null;
  const price=money(p.prices[cur]);
  const priceEl=<span>{offer&&<s className="me-2 opacity-50">{money(offer.original[cur])}</s>}<b>{price}</b></span>;
  async function buy(){
    setBusy(true);setErr("");
    try{const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug:p.slug,currency:cur})});
      const d=await r.json();if(!r.ok||!d.url)throw new Error();location.href=d.url}
    catch{setErr(t("error"));setBusy(false)}
  }
  const title=pick(p.title,l);
  const benefits=[[Palette,"b1","bg-peach"],[MonitorOff,"b2","bg-mint"],[Sparkles,"b3","bg-lilac"],[Smile,"b4","bg-butter"]] as const;
  return <div className="pb-24 md:pb-0">
    <div className="bg-ink px-4 py-2 text-center text-sm text-cream">{t("announce")}</div>
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
      <a href="/" className="font-display text-2xl">{site.brand}</a>
      <nav className="hidden gap-7 text-sm md:flex"><a href="#details">{t("shop")}</a><a href="#benefits">{t("about")}</a><a href="#faq">{t("faq")}</a><a href={`mailto:${site.email}`}>{t("contact")}</a></nav>
      <select aria-label="Language" value={l} onChange={e=>setL(e.target.value)} className="rounded-full border border-ink/20 bg-transparent px-3 py-1.5 text-sm">
        {READY.map(c=><option key={c} value={c}>{LABELS[c]}</option>)}</select>
    </header>

    <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-12 md:grid-cols-2 md:py-20">
      <div>
        <h1 className="font-display text-4xl leading-[1.1] md:text-6xl">{t("heroTitle")}</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">{t("heroSub")}</p>
        <div className="mt-8 flex flex-wrap gap-3"><button onClick={buy} disabled={busy} className={btn}>{t("buy")}</button>
          <a href="#inside" className={btn2}>{t("explore")}</a></div>
        {err&&<p role="alert" className="mt-3 text-sm text-red-700">{err}</p>}
      </div>
      <div className="relative mx-auto w-64 md:w-80">
        <div className="absolute -inset-5 rounded-[2.5rem] bg-peach/60"/>
        <Image src={p.cover} alt={title} width={600} height={750} priority className="relative rounded-2xl shadow-2xl"/>
        {p.previews.slice(0,3).map((s,i)=><motion.div key={s} className={`absolute overflow-hidden rounded-xl bg-white shadow-xl ${float[i]}`} animate={{y:[0,-10,0]}} transition={{duration:4+i,repeat:Infinity,ease:"easeInOut"}}>
          <Image src={s} alt="" width={200} height={260}/></motion.div>)}
      </div>
    </section>

    <section id="benefits" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="font-display text-3xl md:text-4xl">{t("benefitsTitle")}</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map(([I,k,bg])=>
        <div key={k} className={`${bg} rounded-3xl p-6`}><I aria-hidden className="h-7 w-7"/><p className="mt-6 text-lg font-medium">{t(k)}</p></div>)}</div>
    </section>

    <section id="inside" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="font-display text-3xl md:text-4xl">{t("insideTitle")}</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">{p.previews.map((s,i)=>
        <button key={s} onClick={()=>{setZoom(s);setBig(false)}} aria-label={`${title} ${i+1}`} className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
          <Image src={s} alt="" width={400} height={520} loading="lazy" className="w-full"/></button>)}</div>
    </section>
    {zoom&&<div role="dialog" aria-modal className="fixed inset-0 z-50 grid place-items-center overflow-auto bg-ink/85 p-4" onClick={()=>setZoom(null)}>
      <button aria-label="Close" className="absolute end-4 top-4 text-cream"><X/></button>
      <Image src={zoom} alt="" width={900} height={1170} onClick={e=>{e.stopPropagation();setBig(!big)}} className={`max-h-[90vh] w-auto rounded-xl bg-white transition-transform ${big?"scale-150 cursor-zoom-out":"cursor-zoom-in"}`}/></div>}

    <section id="details" className="mx-auto max-w-4xl px-5 py-16">
      <div className="rounded-[2rem] bg-white p-7 shadow-lg md:p-10">
        <h2 className="font-display text-3xl">{title}</h2><p className="mt-1 text-ink/70">{pick(p.subtitle,l)}</p>
        <p className="mt-4 leading-relaxed">{pick(p.description,l)}</p>
        <dl className="mt-6 grid grid-cols-3 gap-4 text-sm">
          <div><dt className="text-ink/60">{t("age")}</dt><dd className="text-lg font-medium">{p.ageRange}</dd></div>
          <div><dt className="text-ink/60">{t("pages")}</dt><dd className="text-lg font-medium">{p.pageCount}</dd></div>
          <div><dt className="text-ink/60">{t("format")}</dt><dd className="text-lg font-medium">{t(p.format)}</dd></div></dl>
        <h3 className="mt-6 font-medium">{t("includes")}</h3>
        <ul className="mt-2 list-disc ps-5 text-ink/80">{p.includes.map((x,i)=><li key={i}>{pick(x,l)}</li>)}</ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div><div className="text-3xl">{priceEl}</div>
            <p className="text-xs text-ink/60">{t("chargedIn")} {cur}{offer&&` · ${t("offerUntil")} ${new Intl.DateTimeFormat(l,{dateStyle:"long"}).format(new Date(offer.endsAt))}`}</p></div>
          <button onClick={buy} disabled={busy} className={btn}>{t("buy")}</button></div>
      </div>
    </section>

    {p.testimonials.length>0&&<section className="mx-auto max-w-6xl px-5 py-16"><h2 className="font-display text-3xl md:text-4xl">{t("lovesTitle")}</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{p.testimonials.map(x=><figure key={x.name} className="rounded-3xl bg-lilac/60 p-6"><blockquote>{pick(x.text,l)}</blockquote><figcaption className="mt-3 text-sm text-ink/70">{x.name}</figcaption></figure>)}</div></section>}

    <section id="faq" className="mx-auto max-w-3xl px-5 py-16">
      <h2 className="font-display text-3xl md:text-4xl">{t("faqTitle")}</h2>
      <div className="mt-6 divide-y divide-ink/10">{p.faq.map((f,i)=><details key={i} className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">{pick(f.q,l)}<ChevronDown aria-hidden className="h-5 w-5 transition group-open:rotate-180"/></summary>
        <p className="mt-3 leading-relaxed text-ink/75">{pick(f.a,l)}</p></details>)}</div>
    </section>

    <section className="mx-auto max-w-4xl px-5 py-16"><div className="rounded-[2rem] bg-butter px-6 py-14 text-center">
      <h2 className="font-display text-3xl md:text-5xl">{t("finalTitle")}</h2><p className="mt-3 text-ink/70">{t("finalSub")}</p>
      <button onClick={buy} disabled={busy} className={`${btn} mt-8`}>{t("buy")}, {price}</button></div></section>

    <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6 border-t border-ink/10 px-5 py-10 text-sm">
      <div><b className="font-display text-lg">{site.brand}</b><p className="mt-1"><a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p className="mt-2 flex gap-4">{Object.entries(site.social).map(([n,u])=><a key={n} href={u} rel="noopener noreferrer">{n}</a>)}</p></div>
      <nav className="flex flex-wrap gap-5">{(["privacy","terms","refund","delivery"] as const).map(k=><a key={k} href={site.policies[k]}>{t(k)}</a>)}</nav>
    </footer>
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-ink/10 bg-cream/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="text-lg">{priceEl}</div><button onClick={buy} disabled={busy} className={btn}>{t("buy")}</button></div>
  </div>;
}
