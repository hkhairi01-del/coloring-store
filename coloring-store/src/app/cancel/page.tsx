import T from "@/components/T";
export default function Cancel(){
  return <main className="mx-auto grid min-h-screen max-w-xl place-items-center px-6 text-center"><div>
    <h1 className="font-display text-4xl"><T k="cancelTitle"/></h1><a href="/" className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-cream"><T k="back"/></a></div></main>;
}
