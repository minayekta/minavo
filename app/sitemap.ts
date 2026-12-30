import type {MetadataRoute} from "next";
import {SITE_URL,pages} from "@/lib/seo";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{
  return [{url:SITE_URL+"/",priority:1},{url:SITE_URL+"/shop/",priority:.9},...Object.keys(pages).map(slug=>({url:`${SITE_URL}/${slug}/`,priority:.8}))];
}
