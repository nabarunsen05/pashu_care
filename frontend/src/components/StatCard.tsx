import type { LucideIcon } from "lucide-react";

export default function StatCard({title,value,icon:Icon, tone="green"}:{title:string; value:string|number; icon:LucideIcon; tone?:string}) {
  const tones:Record<string,string>={green:"bg-[#eaf5ec] text-[#16833d]",amber:"bg-[#fff5dd] text-[#ad7612]",red:"bg-[#fff0ed] text-[#c94a35]",blue:"bg-[#edf4ff] text-[#3973bd]"};
  return <div className="card group relative overflow-hidden p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(32,72,44,.09)]"><span className={`absolute inset-x-0 top-0 h-[3px] ${tone==="red"?"bg-[#e88170]":tone==="amber"?"bg-[#e8bc5c]":tone==="blue"?"bg-[#8bb0e6]":"bg-[#75b888]"}`}/><div className="flex items-center justify-between gap-3"><div><p className="text-[13px] font-semibold text-[#7b887f]">{title}</p><p className="mt-2 text-[32px] font-extrabold leading-none tracking-tight text-[#203526]">{value}</p></div><div className={`grid h-11 w-11 shrink-0 place-items-center rounded-[14px] ${tones[tone]} transition-transform group-hover:scale-105`}><Icon size={20} strokeWidth={2}/></div></div></div>
}
