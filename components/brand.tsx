export default function Brand({light=false}: {light?:boolean}) {
  return <span dir="ltr" className={`inline-flex items-center gap-2.5 ${light?"text-white":"text-plum"}`} aria-label="Minavo Studio">
    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#11786D] text-white"><span className="font-[Arial] text-[24px] font-black tracking-[-.12em] -translate-x-0.5">m.</span></span>
    <span className="font-[Arial] text-[20px] font-bold leading-none tracking-[-.06em]">minavo<span className="ml-1 text-[12px] font-normal tracking-normal opacity-75">studio</span></span>
  </span>;
}
