"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const easing = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div
    className={className}
    initial={reduced ? false : { opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.07 }}
    transition={{ duration: 0.56, delay: reduced ? 0 : delay, ease: easing }}
  >{children}</motion.div>;
}

import { useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

function ScrollWord({word,progress,index,total}:{word:string;progress:MotionValue<number>;index:number;total:number}) {
  const reduced = useReducedMotion();
  const start = index/total;
  const opacity = useTransform(progress,[Math.max(0,start-.05),Math.min(1,start+1/total)],[.25,1]);
  return <motion.span aria-hidden="true" className="word-reveal-word" style={{opacity:reduced?1:opacity}}>{word}</motion.span>;
}

export function ScrollStatement({text}:{text:string}) {
  const ref=useRef<HTMLParagraphElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:["start 90%","end 40%"]});
  const progress=useSpring(scrollYProgress,{stiffness:120,damping:28});
  const words=text.split(" ");
  return <p ref={ref} aria-label={text} className="text-[1.35rem] font-bold leading-[2.1] tracking-[-.025em] sm:text-[1.8rem]">{words.map((word,index)=><ScrollWord key={index} word={word} progress={progress} index={index} total={words.length}/>)}</p>;
}
