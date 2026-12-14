"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell, CalendarDays, ChevronLeft, Home, Leaf, LogOut, Menu, Settings, Stethoscope, Syringe, Users } from "lucide-react";

const roleLinks: Record<string, {label:string; href:string; icon:any}[]> = {
  farmer: [
    {label:"Dashboard", href:"/farmer/dashboard", icon:Home},
    {label:"Animals", href:"/farmer/animals", icon:Leaf},
    {label:"Health Analysis", href:"/farmer/health-analysis", icon:Stethoscope},
    {label:"Vaccinations", href:"/farmer/vaccinations", icon:Syringe},
    {label:"Scheduling", href:"/farmer/scheduling", icon:CalendarDays},
    {label:"Notifications", href:"/farmer/notifications", icon:Bell},
  ],
  veterinarian: [
    {label:"Dashboard", href:"/vet/dashboard", icon:Home},
    {label:"Appointments", href:"/vet/appointments", icon:CalendarDays},
    {label:"Animals", href:"/vet/animals", icon:Leaf},
    {label:"Availability", href:"/vet/availability", icon:Settings},
  ],
  admin: [
    {label:"Dashboard", href:"/admin/dashboard", icon:Home},
    {label:"Users", href:"/admin/users", icon:Users},
    {label:"Animals", href:"/admin/animals", icon:Leaf},
    {label:"Appointments", href:"/admin/appointments", icon:CalendarDays},
  ],
};

export default function DashboardShell({children, role="farmer", title}: {children:React.ReactNode; role?:string; title:string}) {
  const pathname=usePathname();
  const router=useRouter();
  const [collapsed,setCollapsed]=useState(false);
  const [mobile,setMobile]=useState(false);
  const [user,setUser]=useState({name:"Arjun Patel", role:"farmer"});
  useEffect(()=>{const raw=localStorage.getItem("pashucare_user"); if(raw) setUser(JSON.parse(raw));},[]);
  const links=roleLinks[role]||roleLinks.farmer;
  const logout=()=>{localStorage.removeItem("pashucare_user"); router.push("/login");};
  return <div className="min-h-screen bg-[#f5f8f4]">
    {mobile&&<button aria-label="Close navigation" onClick={()=>setMobile(false)} className="fixed inset-0 z-40 bg-[#102416]/45 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#153c25] text-white shadow-xl shadow-[#153c25]/10 transition-all duration-200 ${collapsed?"w-[82px]":"w-[260px]"} ${mobile?"translate-x-0":"-translate-x-full lg:translate-x-0"}`}>
      <div className="flex h-[84px] items-center justify-between border-b border-white/10 px-5"><Link href="/" className="flex items-center gap-3 overflow-hidden"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#2d8950] text-white"><Leaf size={21}/></span>{!collapsed&&<span className="whitespace-nowrap"><span className="block text-[17px] font-black tracking-tight">PashuCare</span><span className="block text-[10px] font-bold uppercase tracking-[.18em] text-[#a6c8ad]">Quantum care</span></span>}</Link><button aria-label={collapsed?"Expand sidebar":"Collapse sidebar"} onClick={()=>setCollapsed(!collapsed)} className="hidden rounded-lg p-2 text-[#b8cdbd] hover:bg-white/10 lg:block"><ChevronLeft className={collapsed?"rotate-180":""} size={18}/></button></div>
      {!collapsed&&<p className="px-6 pb-2 pt-7 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#89aa91]">Workspace</p>}
      <nav className={`flex-1 space-y-1 px-3 ${collapsed?"py-6":"py-2"}`}>{links.map(({label,href,icon:Icon})=>{const active=pathname===href||pathname.startsWith(href+"/"); return <Link onClick={()=>setMobile(false)} key={href} href={href} title={collapsed?label:undefined} className={`relative flex h-11 items-center gap-3 rounded-xl px-3 text-[14px] font-semibold transition-colors ${active?"bg-[#eaf5ec] text-[#176335] shadow-sm":"text-[#c2d5c6] hover:bg-white/10 hover:text-white"} ${collapsed?"justify-center":""}`}>{active&&!collapsed&&<span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#2d8950]"/>}<Icon size={19} strokeWidth={active?2.4:1.9}/>{!collapsed&&label}</Link>})}</nav>
      <div className={`m-3 rounded-2xl border border-white/10 bg-white/[.06] ${collapsed?"p-2":"p-3"}`}>{!collapsed&&<div className="mb-3 flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-[#2d8950] text-sm font-black">{user.name?.[0]||"U"}</div><div className="min-w-0"><p className="truncate text-sm font-bold">{user.name}</p><p className="text-[11px] capitalize text-[#a6c8ad]">{role} account</p></div></div>}<button onClick={logout} title={collapsed?"Logout":undefined} className={`flex h-10 w-full items-center gap-3 rounded-xl px-2 text-sm font-semibold text-[#c2d5c6] transition-colors hover:bg-white/10 hover:text-white ${collapsed?"justify-center":""}`}><LogOut size={18}/>{!collapsed&&"Sign out"}</button></div>
    </aside>
    <div className={`transition-all ${collapsed?"lg:pl-[82px]":"lg:pl-[260px]"}`}>
      <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e8ede7] bg-white/90 px-5 backdrop-blur-xl md:px-8"><div className="flex items-center gap-3"><button aria-label="Open navigation" onClick={()=>setMobile(!mobile)} className="rounded-xl p-2 text-[#526458] hover:bg-[#f0f5ef] lg:hidden"><Menu size={21}/></button><div><p className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#8b9b8f]">{role} workspace</p><h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-[#1c3523]">{title}</h1></div></div><div className="flex items-center gap-3"><span className="hidden text-sm font-medium text-[#748278] sm:block">Good to see you, {user.name.split(" ")[0]}</span><Link aria-label="Notifications" href={`/${role}/notifications`} className="relative rounded-xl border border-[#e7ece6] bg-white p-2.5 text-[#667369] transition hover:border-[#cbdacc] hover:bg-[#f8faf7]"><Bell size={18}/><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-[#e35f4f]"></span></Link></div></header>
      <main className="mx-auto max-w-[1600px] p-5 md:p-8">{children}</main>
    </div>
  </div>
}
