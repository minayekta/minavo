export type ProductPlan={id:string;title:string;price:number;features:readonly string[];featured?:boolean};
export type Product={slug:string;title:string;eyebrow:string;description:string;service:string;status:"planned"|"request";plans:readonly ProductPlan[]};
export const productsCatalog: readonly Product[]=[
  {slug:"resume-builder",title:"رزومه‌ساز آنلاین",eyebrow:"Minavo Resume",description:"یک رزومه مرتب و حرفه‌ای برای معرفی توانایی‌های شما.",service:"رزومه‌ساز",status:"planned",plans:[
    {id:"resume-basic",title:"پایه",price:0,features:["تکمیل اطلاعات رزومه","پیش‌نمایش قالب ساده"]},
    {id:"resume-plus",title:"حرفه‌ای",price:49000,features:["قالب‌های حرفه‌ای پیشنهادی","خروجی PDF پیشنهادی"],featured:true},
    {id:"resume-pro",title:"پیشرفته",price:99000,features:["قالب‌های متنوع","شخصی‌سازی رنگ و فونت پیشنهادی"]},
  ]},
  {slug:"template-design",title:"قالب آماده سایت",eyebrow:"Minavo Templates",description:"قالب‌های دیجیتال برای شروع سریع یک سایت.",service:"طراحی قالب",status:"planned",plans:[
    {id:"template-basic",title:"تک‌صفحه",price:149000,features:["قالب معرفی تک‌صفحه","چیدمان واکنش‌گرا"]},
    {id:"template-plus",title:"چندصفحه",price:349000,features:["چند صفحه متناسب با کسب‌وکار","اجزای رابط کاربری"],featured:true},
    {id:"template-pro",title:"پک کامل",price:699000,features:["مجموعه صفحات و کامپوننت‌ها","راهنمای استفاده"]},
  ]},
  {slug:"business-card",title:"طراحی کارت ویزیت",eyebrow:"Minavo Cards",description:"طرح کارت ویزیت شخصی و حرفه‌ای برای معرفی برند.",service:"طراحی کارت ویزیت",status:"request",plans:[
    {id:"card-basic",title:"اقتصادی",price:99000,features:["انتخاب طرح پایه","درج اطلاعات تماس"]},
    {id:"card-plus",title:"شخصی‌سازی",price:249000,features:["تطبیق با رنگ برند","طراحی پشت و رو"],featured:true},
    {id:"card-pro",title:"اختصاصی",price:490000,features:["طراحی متناسب با نیاز برند","آماده‌سازی فایل طراحی نهایی"]},
  ]},
];
export const formatPrice=(price:number)=>price===0?"رایگان":price.toLocaleString("fa-IR");
export const planHref=(product:Product,plan:ProductPlan)=>"/?service="+encodeURIComponent(product.service)+"&plan="+encodeURIComponent(plan.id)+"#contact";
export function getPlan(id:string){for(const product of productsCatalog){const plan=product.plans.find(p=>p.id===id);if(plan)return {product,plan};}return undefined;}
