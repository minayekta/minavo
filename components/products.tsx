"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { productsCatalog,formatPrice,planHref,type Product } from "@/lib/product-plans";
import { Reveal, ScrollStatement } from "./motion-ui";

export function ResumePreview() {
  const reduced=useReducedMotion();
  const ref=useRef<HTMLDivElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
  const rotate=useTransform(scrollYProgress,[0,.5,1],[4,0,-4]);
  return <div ref={ref} className="relative isolate flex min-h-[210px] items-center justify-center overflow-hidden rounded-xl bg-[#DCEBE9] p-5 sm:min-h-[280px]" aria-label="طرح مفهومی یک رزومه حرفه‌ای">
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,#D7E7E5,#EBF3F4)]"/>
    <motion.div style={{rotate:reduced?0:rotate}} className="w-[175px] rounded-md bg-white p-3 text-[#253745] shadow-[0_12px_35px_#214A4A26] sm:w-[225px]" dir="rtl">
      <div className="flex items-center gap-2 border-b-2 border-[#11786D] pb-2"><div className="h-9 w-9 rounded-full bg-[#D0E6DF]"/><div><div className="text-xs font-bold">نام و نام خانوادگی</div><div className="mt-1 text-[10px] text-muted">عنوان شغلی</div></div></div>
      {["درباره من","سوابق کاری","مهارت‌ها","تحصیلات"].map((item,i)=><div key={item} className="mt-3"><p className="text-[10px] font-bold text-[#11786D]">{item}</p><div className="mt-1 h-1.5 rounded bg-[#E3E9EB]"/><div className="mt-1 h-1.5 rounded bg-[#E3E9EB]" style={{width:`${72+i*5}%`}}/></div>)}
    </motion.div>
    <div className="absolute bottom-4 left-3 rounded-lg bg-[#153745] px-3 py-2 text-xs font-bold text-white shadow-lg">پیش‌نمایش مفهومی</div>
  </div>;
}

function ProductArtwork({slug}:{slug:string}) {
  if(slug==="resume-builder")return <ResumePreview/>;
  return <div dir="ltr" className="relative grid min-h-[210px] place-items-center overflow-hidden rounded-xl border border-white/40 bg-[#DBE8EA] sm:min-h-[280px]">
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_30%,#A2CFC4,transparent_72%)]"/>
    {slug==="template-design"?<motion.div whileHover={{rotate:0,y:-4}} initial={{rotate:-4}} className="relative w-[80%] max-w-[280px] overflow-hidden rounded-xl border border-white bg-white shadow-xl">
      <div className="flex items-center gap-1 bg-[#183747] px-3 py-2"><i className="h-1.5 w-1.5 rounded-full bg-[#9AE1D1]"/><i className="h-1.5 w-1.5 rounded-full bg-white/50"/><i className="h-1.5 w-1.5 rounded-full bg-white/50"/></div>
      <div className="p-3"><div className="grid gap-2 sm:grid-cols-2"><div className="rounded-md bg-[#E4EFEA] p-3"><p className="font-[Arial] text-xl font-bold leading-tight">Build.<br/>Launch.</p><div className="mt-2 h-2 w-3/4 rounded bg-[#A6C8BE]"/></div><div className="rounded-md bg-[#234554] p-3"><div className="h-12 rounded bg-[#78BBAA]"/></div></div><div className="mt-3 grid grid-cols-3 gap-2">{[0,1,2].map(n=><div key={n} className="h-10 rounded bg-[#DCE8EB]"/>)}</div></div>
    </motion.div>:<div className="relative h-[144px] w-[235px]">
      <motion.div whileHover={{rotate:0,x:0}} initial={{rotate:-13,x:-12}} className="absolute top-0 h-[100px] w-[182px] rounded-lg bg-[#193845] p-3 text-white shadow-xl"><div className="text-sm font-bold">MINAVO.</div><div className="mt-2 h-px w-9 bg-[#8DE5CB]"/><div className="mt-4 text-[10px] text-[#A7E6D6]">DESIGN & DIGITAL</div></motion.div>
      <motion.div whileHover={{rotate:0,x:0}} initial={{rotate:10,x:18}} className="absolute bottom-0 right-0 h-[100px] w-[182px] rounded-lg bg-white p-3 shadow-xl"><div className="text-sm font-bold text-plum">YOUR BRAND</div><div className="mt-2 h-1 w-12 rounded bg-[#83C4B6]"/><div className="mt-3 space-y-1"><div className="h-1 w-24 rounded bg-[#D8E4E6]"/><div className="h-1 w-20 rounded bg-[#D8E4E6]"/></div></motion.div>
    </div>}
  </div>;
}

export function PlanCards({product,anchor="product-plans"}:{product:Product;anchor?:string}){
  return <section id={anchor} className="mt-7 scroll-mt-24">
    <div className="mb-4"><h2 className="section-title">پلن‌های {product.title}</h2><p className="mt-1 text-sm leading-7 text-muted">{product.status==="planned"?"قیمت‌ها و امکانات پیشنهادی‌اند؛ خرید و دانلود پس از آماده‌شدن محصول فعال می‌شود. در حال حاضر فقط امکان اعلام علاقه‌مندی وجود دارد.":"قیمت‌ها پیشنهادی‌اند و پس از بررسی جزئیات سفارش تأیید می‌شوند. چاپ و هزینه‌های جانبی شامل این مبالغ نیست."}</p></div>
    <div className="grid gap-3 md:grid-cols-3">{product.plans.map((p,i)=><Reveal key={p.id} delay={i*.06} className="h-full"><motion.article whileHover={{y:-4}} className={`flex h-full flex-col rounded-card border p-5 ${p.featured?"border-[#11786D] bg-[#193845] text-white":"border-line bg-white"}`}>
      <h3 className="text-lg font-bold">{p.title}</h3><div className="my-3 flex flex-wrap items-baseline gap-1"><strong className="text-[1.8rem] font-bold">{formatPrice(p.price)}</strong>{p.price>0&&<span className="text-sm">تومان</span>}</div><ul className="mb-4 flex-1 space-y-2 border-t border-current/20 pt-3">{p.features.map(f=><li key={f} className="flex items-baseline gap-2 text-sm leading-7"><span aria-hidden="true" className={p.featured?"text-[#A7E6D6]":"text-accent"}>✓</span>{f}</li>)}</ul><a href={planHref(product,p)} className={`button-base w-full ${p.featured?"border-[#A7E6D6] bg-[#A7E6D6] text-plum hover:bg-white":"bg-cream hover:bg-bubble"}`}>{product.status==="planned"?"اعلام علاقه‌مندی":"درخواست سفارش"}</a>
    </motion.article></Reveal>)}</div>
  </section>;
}
export default function Products() {
  return <section id="products" className="shell section-pad">
    <Reveal className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">محصولات و طرح‌های دیجیتال</p><h2 className="section-title">ابزارهای کاربردی، با قیمت اقتصادی</h2></div><a href="/shop/" className="button-secondary">همه محصولات و تعرفه‌ها</a></Reveal>
    <div className="grid gap-3 md:grid-cols-3">{productsCatalog.map((p,i)=><Reveal key={p.slug} delay={i*.07} className="h-full"><motion.article whileHover={{y:-5}} className="group flex h-full flex-col rounded-card border border-line bg-white p-3 sm:p-4"><ProductArtwork slug={p.slug}/><div className="flex flex-1 flex-col pt-3"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-bold">{p.title}</h3><span className="rounded-md bg-[#E8F0F1] px-2 py-1 text-xs font-medium text-muted">{p.status==="planned"?"به‌زودی":"قابل درخواست"}</span></div><p className="mt-2 text-sm leading-7 text-muted">{p.description}</p><p className="my-3 text-sm text-muted">شروع از <strong className="text-lg text-plum">{formatPrice(p.plans[0].price)}</strong>{p.plans[0].price>0?" تومان":""}</p><a href={`/${p.slug}/#product-plans`} className="button-primary mt-auto w-full">مشاهده پلن‌ها</a></div></motion.article></Reveal>)}</div>
    <div className="mt-6 overflow-hidden rounded-card border border-line bg-[linear-gradient(115deg,#E1F0EC,#EDEAF7)] p-5 text-plum sm:p-7"><ScrollStatement text="یک طراحی خوب فقط زیبا نیست؛ باید به رشد کسب‌وکار کمک کند، کارها را ساده‌تر کند و تجربه‌ای به‌یادماندنی بسازد."/></div>
  </section>;
}
