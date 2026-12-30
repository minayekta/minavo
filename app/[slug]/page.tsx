import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {pages,type PageSlug,brand} from "@/lib/seo";
import Brand from "@/components/brand";
import {ResumePreview,PlanCards} from "@/components/products";
import {productsCatalog} from "@/lib/product-plans";

export function generateStaticParams() {return Object.keys(pages).map(slug=>({slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params; const p=pages[slug as PageSlug];if(!p)return {};
  return {title:p.title,description:p.description,alternates:{canonical:`/${slug}/`},openGraph:{title:`${p.title} | ${brand}`,description:p.description,url:`/${slug}/`}};
}
export default async function Landing({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const page=pages[slug as PageSlug];if(!page)notFound();
  const product=slug==="resume-builder";
  const catalogProduct=productsCatalog.find(p=>p.slug===slug);
  const requestUrl=`/?service=${encodeURIComponent(page.service)}#contact`;
  return <><header className="border-b border-line bg-white"><div className="shell flex min-h-[65px] items-center justify-between gap-3"><a href="/" aria-label="خانه"><Brand/></a><a href="/#services" className="text-sm font-bold text-accent">خدمات میناوو</a></div></header>
  <main className="shell py-6 sm:py-9"><nav aria-label="مسیر صفحه" className="mb-4 text-sm text-muted"><a href="/" className="hover:underline">خانه</a> / {page.title}</nav>
  <article className="overflow-hidden rounded-[22px] border border-line bg-white"><div className="grid items-center gap-4 bg-[#172B39] p-5 text-white sm:p-8 lg:grid-cols-[1.2fr_.8fr]"><div>{product&&<p className="mb-2 font-bold text-[#A7E6D6]">در حال آماده‌سازی</p>}<h1 className="text-[1.7rem] font-bold leading-[1.75] sm:text-[2.15rem]">{page.title}</h1><p className="mt-3 max-w-[690px] text-base leading-8 text-[#D8E5E9]">{page.intro}</p><a href={requestUrl} className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[#A7E6D6] px-5 text-sm font-bold text-plum">{product?"پرسش درباره رزومه‌ساز":"درخواست مشاوره"}</a></div>{product?<ResumePreview/>:<div className="hidden rounded-xl border border-white/20 p-5 lg:block"><Brand light/><p className="mt-3 text-base leading-8 text-[#D8E5E9]">طراحی، توسعه و محصولات دیجیتال</p></div>}</div><div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-7">{page.sections.map(([t,d])=><section key={t} className="rounded-xl border border-line p-4 sm:p-5"><h2 className="text-lg font-bold">{t}</h2><p className="mt-2 text-base leading-8 text-muted">{d}</p></section>)}</div></article>
  {catalogProduct&&<PlanCards product={catalogProduct}/>}
  <section className="mt-6"><h2 className="text-xl font-bold">صفحات مرتبط</h2><ul className="mt-3 flex flex-wrap gap-2">{Object.entries(pages).filter(([id])=>id!==slug).map(([id,p])=><li key={id}><a href={`/${id}/`} className="inline-flex rounded-lg border border-line bg-white px-3 py-2 text-sm hover:border-accent">{p.title}</a></li>)}</ul></section></main>
  <footer className="border-t border-line"><div className="shell flex flex-wrap items-center justify-between gap-3 py-4"><a href="/"><Brand/></a><a dir="ltr" href="tel:+989195090353" className="font-bold">09195090353</a></div></footer></>;
}
