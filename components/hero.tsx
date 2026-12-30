"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { easing } from "./motion-ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
  const slow=useTransform(scrollYProgress,[0,1],[0,42]);
  const fast=useTransform(scrollYProgress,[0,1],[0,-30]);
  return <section ref={ref} id="home" className="relative isolate overflow-hidden">
    <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-56 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,#B6A9E84D_0%,#D2EDE980_40%,transparent_72%)] blur-2xl"/>
    <div className="shell grid min-w-0 items-center gap-6 py-7 sm:gap-9 sm:py-11 lg:grid-cols-[.95fr_1.05fr] lg:gap-12 lg:py-14">
      <motion.div initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:easing}} className="relative">
        <p className="mb-3 text-sm font-bold text-accent">استودیوی مستقل طراحی و توسعه دیجیتال</p>
        <h1 className="text-[clamp(1.95rem,5vw,3rem)] font-bold leading-[1.65] tracking-[-.045em]">ایده‌های خلاقانه،<br/><span className="text-accent">محصولات دیجیتال حرفه‌ای.</span></h1>
        <p className="mt-4 max-w-[500px] leading-8 text-muted">از طراحی سایت و هویت بصری تا قالب‌ها و ابزارهای کاربردی؛ میناوو کنار شماست تا حضوری حرفه‌ای و متمایز در دنیای دیجیتال داشته باشید.</p>
        <div className="mt-5 flex flex-wrap gap-2.5"><motion.a whileHover={{y:-3}} whileTap={{scale:.98}} className="inline-flex min-h-11 items-center rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white" href="#contact">شروع یک پروژه</motion.a><a className="button-secondary" href="/shop/">محصولات و تعرفه‌ها</a></div>
      </motion.div>
      <motion.div initial={reduced?false:{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} transition={{duration:.8,ease:easing}} className="relative grid min-w-0 grid-cols-[1.45fr_1fr] gap-3 sm:gap-4">
        <motion.div style={{y:reduced?0:slow}} className="relative min-h-[220px] overflow-hidden rounded-[24px] bg-[#DCE7E6] sm:min-h-[330px] lg:min-h-[385px]">
          <div className="project-visual absolute inset-0" style={{backgroundPosition:"0% 50%",backgroundSize:"auto 100%"}} role="img" aria-label="نمونه مفهومی طراحی وب کافه"/>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132C38] via-[#132C38]/60 to-transparent p-4 pt-12 text-white"><h2 className="font-bold">طراحی وب و تجربه دیجیتال</h2><p className="mt-1 text-xs text-[#CFE5E2]">نمونه مفهومی</p></div>
        </motion.div>
        <motion.div style={{y:reduced?0:fast}} className="relative mt-5 flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-[#E4EEEF] p-3 sm:p-4">
          <div className="relative isolate flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#D4E5DF] p-3">
            <motion.div animate={reduced?undefined:{rotate:[-7,-3,-7],y:[0,-6,0]}} transition={{duration:6,repeat:Infinity,ease:"easeInOut"}} className="w-full max-w-[140px] rounded-md bg-white p-2.5 shadow-xl sm:p-3"><div className="mb-2 h-1.5 w-12 rounded bg-accent"/><div className="text-[10px] font-bold text-plum sm:text-xs">رزومه حرفه‌ای</div><div className="mt-3 space-y-1.5">{[1,2,3,4,5].map(i=><div key={i} className="h-1.5 rounded bg-[#DCE6E8]" style={{width:`${60+i*7}%`}}/>)}</div><div className="mt-4 h-10 rounded bg-[#D6E8E3]"/></motion.div>
          </div>
          <div className="pt-3"><p className="text-xs font-bold text-accent">محصول در حال آماده‌سازی</p><p className="mt-1 font-bold text-plum sm:text-lg">رزومه‌ساز میناوو</p></div>
        </motion.div>
      </motion.div>
    </div>
  </section>;
}
