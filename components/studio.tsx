"use client";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { navItems, projects, services, plans, serviceOptions } from "@/lib/content";
import type { Project } from "@/lib/content";
import Hero from "./hero";
import Brand from "./brand";
import Products from "./products";
import {getPlan,formatPrice} from "@/lib/product-plans";
import { Reveal, easing } from "./motion-ui";

const phone = "09195090353";
const phoneHref = "tel:+989195090353";

function Header() {
  const [open, setOpen] = useState(false);
  const {scrollYProgress}=useScroll(); const progress=useSpring(scrollYProgress,{stiffness:150,damping:28});
  return <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur-md"><motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-right bg-accent" style={{scaleX:progress}}/>
    <div className="shell flex min-h-[65px] items-center justify-between gap-3 lg:min-h-[73px]">
      <a href="#home" aria-label="مینا‌وو، صفحه اصلی" onClick={()=>setOpen(false)} className="shrink-0">
        <Brand/>
      </a>
      <nav aria-label="منوی اصلی" className="hidden items-center gap-5 lg:flex xl:gap-7">
        {navItems.map(([label,href])=><a key={href} href={href} className="whitespace-nowrap text-sm font-bold transition-colors hover:text-accent">{label}</a>)}
      </nav>
      <a href="#contact" className="button-primary hidden lg:inline-flex">شروع همکاری </a>
      <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open?"بستن منو":"باز کردن منو"} onClick={()=>setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-plum lg:hidden"><span aria-hidden="true" className="text-xl">{open?"×":"☰"}</span></button>
    </div>
    <AnimatePresence initial={false}>{open && <motion.nav id="mobile-menu" aria-label="منوی موبایل" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-line lg:hidden"><div className="shell grid gap-1 py-3">{navItems.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)} className="rounded-lg px-3 py-2.5 font-bold hover:bg-bubble/30">{label}</a>)}<a href="#contact" onClick={()=>setOpen(false)} className="button-primary mt-2">شروع همکاری</a></div></motion.nav>}</AnimatePresence>
  </header>;
}
function SectionHeading({label,title,description}: {label:string;title:string;description?:string}) {
  return <Reveal className="mb-4 sm:mb-6"><p className="eyebrow">{label}</p><h2 className="section-title">{title}</h2>{description && <p className="mt-1 max-w-[650px] text-sm leading-8 text-muted sm:text-base">{description}</p>}</Reveal>;
}
function LegacyRibbon() {
  const reduced = useReducedMotion();
  const words = ["طراحی وب","هویت بصری","خلاقیت","موشن دیزاین","تجربه دیجیتال"];
  return <div dir="ltr" aria-label={words.join("، ")} className="overflow-hidden border-y border-plum bg-yellow py-2.5 sm:py-3">
    <motion.div aria-hidden="true" className="flex w-max" animate={reduced?undefined:{x:["0%","-50%"]}} transition={{duration:24,ease:"linear",repeat:Infinity}}>{[0,1].map(n=><div key={n} className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10">{[...words,...words].map((w,i)=><span key={i} className="flex items-center gap-6 whitespace-nowrap text-sm font-bold sm:gap-10 sm:text-base"><span dir="rtl">{w}</span><span className="text-xl">✿</span></span>)}</div>)}</motion.div>
  </div>;
}
function Work({onProject}:{onProject:(p:Project)=>void}) {
  return <section id="work" className="shell section-pad">
    <SectionHeading label="نمونه‌کارها" title="پروژه‌ها و نمونه‌کارهای مفهومی" description="کانسپت‌های طراحی مینا‌وو برای کسب‌وکارهای مختلف؛ این نمونه‌ها پروژه‌ی مفهومی هستند."/>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">{projects.map((p,i)=><Reveal key={p.id} delay={i*.06} className="h-full"><motion.button type="button" onClick={()=>onProject(p)} whileHover={{y:-4}} whileTap={{scale:.99}} className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-[#FFFFFF] text-right">
      <div role="img" aria-label={p.title} className="project-visual aspect-[1.14] w-full transition-[filter] group-hover:brightness-105" style={{backgroundPosition:p.position}}/>
      <div className="flex w-full items-center justify-between gap-2 p-4"><div><p className="text-xs text-muted">{p.type}</p><h3 className="mt-1 text-lg font-bold">{p.title}</h3></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-plum text-xl transition-colors group-hover:bg-bubble" aria-hidden="true">↖</span></div>
    </motion.button></Reveal>)}</div>
  </section>;
}
function ProjectDialog({project,onClose,onService}:{project:Project|null;onClose:()=>void;onService:(s:string)=>void}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(()=>{const d=ref.current;if(project && d && !d.open)d.showModal();else if(!project && d?.open)d.close();},[project]);
  return <dialog ref={ref} aria-labelledby="project-title" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)ref.current?.close();}} className="m-auto w-[calc(100%-24px)] max-w-[650px] overflow-y-auto rounded-card border border-line bg-cream p-0 text-plum">
    {project && <div className="relative"><button type="button" aria-label="بستن" onClick={()=>ref.current?.close()} className="absolute left-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-plum bg-cream text-2xl">×</button><div className="project-visual aspect-[1.3] w-full" style={{backgroundPosition:project.position}}/><div className="p-5 sm:p-6"><p className="eyebrow">کانسپت طراحی</p><h2 id="project-title" className="section-title">{project.title}</h2><p className="mt-2 leading-8 text-muted">{project.description}</p><div className="my-4 flex flex-wrap gap-2">{project.tags.map(t=><span className="chip" key={t}>{t}</span>)}</div><button className="button-primary" onClick={()=>{ref.current?.close();onService(project.service);}}>درخواست پروژه مشابه</button></div></div>}
  </dialog>;
}
function Services({onService}:{onService:(s:string)=>void}) {
  return <section id="services" className="border-y border-line bg-white"><div className="shell section-pad">
    <SectionHeading label="خدمات مینا‌وو" title="خدمات طراحی و توسعه دیجیتال"/>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">{services.map((s,i)=><Reveal key={s.title} delay={i*.045} className="h-full"><motion.article whileHover={{y:-3}} className={`flex h-full flex-col rounded-card border border-plum/15 p-4 sm:p-5 ${s.color}`}>
      <div className="flex flex-col items-start gap-3"><span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-plum/30 bg-cream/40 text-2xl">{s.symbol}</span><div><h3 className="text-lg font-bold sm:text-xl">{s.title}</h3><p className="mt-1 text-sm leading-7 text-plum/85">{s.description}</p></div></div>
      <div className="my-3 flex flex-wrap gap-1.5">{s.tags.map(t=><span className="chip" key={t}>{t}</span>)}</div>
      <div className="mt-auto flex flex-wrap items-center gap-3"><button onClick={()=>onService(s.value)} className="self-start rounded-lg py-1 text-sm font-bold hover:underline">{s.action}</button><a href={s.href} className="text-sm font-bold text-accent hover:underline">اطلاعات بیشتر</a></div>
    </motion.article></Reveal>)}</div>
  </div></section>;
}
function About() {
  return <section id="about" className="shell section-pad"><div className="grid items-stretch gap-4 lg:grid-cols-[.8fr_1.2fr]">
    <Reveal className="flex flex-col justify-center rounded-card bg-[linear-gradient(130deg,#E1F0EC,#EDEAF7)] p-5 sm:p-7"><p className="eyebrow">پشت مینا‌وو</p><h2 className="section-title">سلام، من مینا هستم. </h2><p className="mt-2 leading-8 text-plum/85">طراح و توسعه‌دهنده فرانت‌اند هستم. مینا‌وو استودیوی مستقل منه؛ جایی برای ترکیب طراحی، تکنولوژی و ایده‌های تازه. دوست دارم کسب‌وکارها حضور دیجیتال قشنگ و کاربردی داشته باشن.</p><a href="#contact" className="mt-4 self-start button-primary">شروع همکاری</a></Reveal>
    <Reveal className="rounded-card border border-line bg-[#FFFFFF] p-5 sm:p-6"><h2 className="text-xl font-bold sm:text-2xl">چطور با هم کار می‌کنیم؟</h2><ol className="mt-3 grid gap-2">{[["گفت‌وگو و شناخت","درباره کسب‌وکارت، نیازها و بودجه صحبت می‌کنیم."],["طراحی و تأیید","مسیر بصری و جزئیات پروژه رو مشخص می‌کنیم."],["اجرا و تحویل","پروژه رو توسعه می‌دیم، بررسی می‌کنیم و تحویل می‌دیم."],["پشتیبانی","برای نگهداری و امکانات بعدی، در ارتباط می‌مونیم."]].map(([t,d],i)=><li className="flex items-center gap-3 border-t border-line py-2" key={t}><span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bubble font-bold">{(i+1).toLocaleString("fa-IR")}</span><div><h3 className="font-bold">{t}</h3><p className="text-sm leading-7 text-muted">{d}</p></div></li>)}</ol></Reveal>
  </div></section>;
}

function Guides() {
  const guides=[{title:"چطور یک رزومه حرفه‌ای بنویسیم؟",text:"از عنوان شغلی تا سوابق کاری و مهارت‌ها.",href:"/resume-guide/",slug:"resume"},{title:"راهنمای رایگان طراحی کارت ویزیت",text:"اصول چیدمان، رنگ و خوانایی برای طراحی کارت.",href:"/free-business-card/",slug:"card"},{title:"قالب آماده یا طراحی اختصاصی؟",text:"تفاوت این دو مسیر را برای سایت خود بشناسید.",href:"/template-design/",slug:"template"}];
  return <section className="shell section-pad"><SectionHeading label="راهنما و آموزش" title="ایده‌هایی برای شروع بهتر"/>
    <div className="grid gap-3 sm:grid-cols-3">{guides.map((g,i)=><Reveal key={g.slug} delay={i*.06} className="h-full"><motion.a whileHover={{y:-4}} href={g.href} className="flex h-full flex-col rounded-card border border-line bg-white p-4 sm:p-5"><div className="mb-3 h-2 w-14 rounded-full bg-[linear-gradient(90deg,#11786D,#A99CD9)]"/><h3 className="font-bold leading-7">{g.title}</h3><p className="mt-2 flex-1 text-sm leading-7 text-muted">{g.text}</p><span className="mt-3 text-sm font-bold text-accent">مطالعه راهنما</span></motion.a></Reveal>)}</div>
  </section>;
}

function Pricing({onService}:{onService:(s:string)=>void}) {
  return <section id="pricing" className="border-y border-line bg-[#EEF3F5]"><div className="shell section-pad"><SectionHeading label="تعرفه طراحی سایت" title="متناسب با نیاز و بودجه شما" description="قیمت‌ها پیشنهادی و از این مبالغ شروع می‌شن؛ مبلغ نهایی بعد از بررسی امکانات مشخص می‌شه."/><div className="grid gap-3 md:grid-cols-3 sm:gap-4">{plans.map((p,i)=><Reveal key={p.title} delay={i*.05} className="h-full"><article className={`flex h-full flex-col rounded-card border p-5 ${p.featured?"border-plum bg-plum text-cream":"border-plum/20 bg-cream"}`}><h3 className="text-xl font-bold">{p.title}</h3><p className={`mt-1 text-sm leading-7 ${p.featured?"text-bubble":"text-muted"}`}>{p.subtitle}</p><p className="mt-3 flex items-baseline gap-1"><span className="text-sm">از</span><strong className="text-3xl font-black">{p.amount}</strong><span className="text-sm">میلیون تومان</span></p><ul className="my-4 flex-1 space-y-2 border-t border-current/20 pt-4">{p.items.map(v=><li key={v} className="flex items-baseline gap-2 text-sm leading-7"><span aria-hidden="true">✓</span>{v}</li>)}</ul><button onClick={()=>onService(p.service)} className={`button-base w-full ${p.featured?"border-bubble bg-bubble text-plum hover:bg-yellow":"hover:bg-bubble/40"}`}>انتخاب این پکیج</button></article></Reveal>)}</div></div></section>;
}
function Contact({service,setService,selectedPlan}:{service:string;setService:(s:string)=>void;selectedPlan:string}) {
  const chosen=getPlan(selectedPlan);
  const activePlan=chosen?.product.service===service?chosen:undefined;
  const [brief,setBrief]=useState("");
  const [status,setStatus]=useState("");
  function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d=new FormData(e.currentTarget);
    setBrief(["درخواست همکاری با مینا‌وو", "نام: "+d.get("name"),"شماره تماس: "+d.get("phone"),"خدمت: "+d.get("service"),...(activePlan?["پلن: "+activePlan.plan.title,"قیمت پیشنهادی: "+formatPrice(activePlan.plan.price)+(activePlan.plan.price?" تومان":""),"وضعیت: "+(activePlan.product.status==="planned"?"اعلام علاقه‌مندی؛ خرید فعال نیست":"درخواست سفارش؛ نیازمند تأیید")]:[]),"توضیحات: "+(d.get("description")||"—")].join("\n"));
    setStatus("");
  }
  async function copy() {
    try {await navigator.clipboard.writeText(brief);setStatus("متن کپی شد.");}
    catch {setStatus("کپی خودکار ممکن نبود؛ متن رو انتخاب و کپی کن.");}
  }
  function download() {const url=URL.createObjectURL(new Blob([brief],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="minavo-project.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  return <section id="contact" className="shell section-pad"><div className="grid gap-5 rounded-card border border-plum/15 bg-[linear-gradient(120deg,#D8EDE7,#E9E8F7)] p-4 sm:p-7 lg:grid-cols-[.8fr_1.2fr] lg:gap-8 lg:p-9">
    <Reveal className="flex flex-col justify-center"><p className="eyebrow">ارتباط با مینا‌وو</p><h2 className="section-title">بیایید پروژه‌تان را شروع کنیم.</h2><p className="mt-2 leading-8 text-plum/80">ایده‌ات رو تعریف کن تا با هم بهترین مسیر رو برای کسب‌وکارت پیدا کنیم.</p><a href={phoneHref} className="mt-4 inline-flex self-start items-center gap-2 rounded-full border border-plum bg-cream px-4 py-2.5 text-lg font-bold"><span aria-hidden="true">☎</span><bdi dir="ltr">{phone}</bdi></a><p className="mt-2 text-sm text-plum/80">تماس مستقیم با مینا</p></Reveal>
    <Reveal><form onSubmit={submit} className="grid gap-3 rounded-card bg-cream p-4 sm:p-5"><div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-bold">نام و نام خانوادگی<input name="name" className="field" placeholder="نام شما" required autoComplete="name"/></label><label className="text-sm font-bold">شماره همراه<input name="phone" className="field text-right" type="tel" dir="ltr" autoComplete="tel" placeholder="09..." required/></label></div><label className="text-sm font-bold">چه خدمتی نیاز داری؟<select id="service" className="field" name="service" value={service} onChange={e=>setService(e.target.value)} required><option value="" disabled>انتخاب خدمت</option>{serviceOptions.map(s=><option key={s} value={s}>{s}</option>)}</select></label>{activePlan&&<div className="rounded-xl border border-line bg-white p-3 text-sm leading-7"><strong>{activePlan.product.title} — {activePlan.plan.title}</strong><p>قیمت پیشنهادی: {formatPrice(activePlan.plan.price)}{activePlan.plan.price>0?" تومان":""}</p><p className="text-muted">{activePlan.product.status==="planned"?"محصول هنوز عرضه نشده؛ این درخواست خرید یا پرداخت نیست.":"سفارش پس از تماس و تأیید جزئیات نهایی می‌شود."}</p></div>}<label className="text-sm font-bold">درباره پروژه‌ات بگو<textarea className="field min-h-[90px] resize-y" name="description" rows={3} placeholder="مثلاً برای فروشگاهم یه سایت می‌خوام…"/></label><button className="button-primary w-full" type="submit">آماده‌سازی درخواست همکاری </button><p className="text-xs leading-6 text-muted">درخواست روی همین دستگاه آماده می‌شه؛ برای ارسال به مینا متن رو کپی کن یا فایل رو دانلود کن.</p>
    </form><AnimatePresence>{brief && <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="mt-3 rounded-card bg-cream p-4"><h3 className="font-bold">متن آماده درخواست</h3><textarea readOnly value={brief} className="field min-h-[125px] resize-y" aria-label="متن درخواست"/><div className="mt-3 flex flex-wrap gap-2"><button onClick={copy} className="button-primary">کپی متن</button><button onClick={download} className="button-secondary">دانلود فایل</button><a href={phoneHref} className="button-secondary">تماس با مینا</a></div><p role="status" className="mt-1 text-sm text-muted">{status}</p></motion.div>}</AnimatePresence></Reveal>
  </div></section>;
}
function Footer() {
  return <footer className="border-t border-line bg-cream"><div className="shell flex flex-wrap items-center justify-between gap-3 py-4"><a href="#home" aria-label="بازگشت به بالای صفحه"><Brand/></a><nav aria-label="دسترسی سریع" className="flex flex-wrap gap-3 text-sm text-muted"><a href="/website-design/">طراحی سایت</a><a href="/template-design/">طراحی قالب</a><a href="/business-card/">کارت ویزیت</a><a href="/free-business-card/">راهنمای طراحی رایگان</a><a href="/resume-builder/">رزومه ساز</a><a href="/resume-guide/">راهنمای رزومه</a></nav><a href={phoneHref} className="text-sm font-bold" dir="ltr">{phone}</a></div></footer>;
}
export default function Studio() {
  const [project,setProject]=useState<Project|null>(null);
  const [service,setService]=useState("");
  const [selectedPlan,setSelectedPlan]=useState("");
  useEffect(()=>{const q=new URLSearchParams(window.location.search);const requested=q.get("service");const plan=q.get("plan");if(requested && serviceOptions.includes(requested))setService(requested);if(plan&&getPlan(plan))setSelectedPlan(plan);},[]);
  function chooseService(s:string) {setSelectedPlan("");setService(s);setProject(null);document.getElementById("contact")?.scrollIntoView({block:"start"});document.getElementById("service")?.focus({preventScroll:true});}
  return <MotionConfig reducedMotion="user" transition={{ease:easing,duration:.3}}><Header/><main><Hero/><Services onService={chooseService}/><About/><Work onProject={setProject}/><Products/><Guides/><Pricing onService={chooseService}/><Contact service={service} setService={setService} selectedPlan={selectedPlan}/></main><Footer/><ProjectDialog project={project} onClose={()=>setProject(null)} onService={chooseService}/></MotionConfig>;
}
