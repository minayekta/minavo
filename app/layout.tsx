import type { Metadata } from "next";
import {SITE_URL,brand} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase:new URL(SITE_URL),
  title:{default:"Minavo Studio | طراحی سایت، قالب، کارت ویزیت و رزومه ساز",template:"%s | Minavo Studio"},
  description:"مینا‌وو استودیو؛ طراحی سایت و قالب، طراحی هویت بصری و کارت ویزیت، معرفی رزومه‌ساز و محصولات دیجیتال برای افراد و کسب‌وکارها.",
  alternates:{canonical:"/"},
  openGraph:{type:"website",siteName:brand,title:"Minavo Studio | طراحی و محصولات دیجیتال",description:"طراحی سایت، قالب، کارت ویزیت و محصولات دیجیتال میناوو استودیو.",locale:"fa_IR",url:"/"},
  icons:{icon:"/icon.svg"},
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
