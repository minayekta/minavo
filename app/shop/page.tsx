import type {Metadata} from "next";
import Brand from "@/components/brand";
import {PlanCards} from "@/components/products";
import {productsCatalog} from "@/lib/product-plans";
export const metadata:Metadata={title:"فروشگاه محصولات دیجیتال و تعرفه‌ها",description:"پلن‌های اقتصادی پیشنهادی رزومه‌ساز، قالب سایت و طراحی کارت ویزیت در میناوو استودیو.",alternates:{canonical:"/shop/"}};
export default function Shop(){
  return <><header className="border-b border-line bg-white"><div className="shell flex min-h-[65px] items-center justify-between gap-3"><a href="/"><Brand/></a><a href="/#contact" className="button-secondary">ارتباط با ما</a></div></header>
  <main className="shell py-6 sm:py-9"><section className="rounded-[22px] bg-[#172B39] p-6 text-white sm:p-9"><p className="mb-2 text-sm font-bold text-[#A7E6D6]">Minavo Studio</p><h1 className="section-title">محصولات دیجیتال و پلن‌های خرید</h1><p className="mt-2 max-w-[680px] leading-8 text-[#CEE0E8]">پلن مناسب خودتان را پیدا کنید. رزومه‌ساز و قالب‌های آماده در دست توسعه هستند؛ برای سفارش طرح کارت ویزیت می‌توانید درخواست آماده کنید. پرداخت آنلاین هنوز فعال نیست.</p></section>{productsCatalog.map(p=><PlanCards key={p.slug} product={p} anchor={p.slug+"-plans"}/>)}<div className="mt-7 rounded-card border border-line bg-white p-5"><h2 className="text-lg font-bold">سؤال دارید؟</h2><p className="my-2 text-base text-muted">برای بررسی امکانات، شرایط سفارش و زمان تحویل تماس بگیرید.</p><a className="button-primary" href="tel:+989195090353"><bdi>09195090353</bdi></a></div></main></>;
}
