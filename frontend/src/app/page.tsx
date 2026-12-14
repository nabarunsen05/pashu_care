import Link from "next/link";
import { ArrowRight, Bell, CalendarDays, Leaf, ScanHeart, ShieldCheck, Sprout, Syringe } from "lucide-react";

export default function Home() {
  const features = [
    [Sprout, "Animal Management", "Register and manage every animal with complete health profiles."],
    [ScanHeart, "AI Disease Risk Analysis", "Get transparent, preliminary health-risk insights."],
    [ShieldCheck, "Health Monitoring", "Track conditions, observations, and medical history."],
    [Syringe, "Smart Vaccination Tracking", "Never miss a dose with clear digital schedules."],
    [Bell, "Automated Reminders", "Receive timely vaccination and appointment alerts."],
    [CalendarDays, "Quantum-Inspired Scheduling", "Balance priorities, travel, and veterinary availability."],
  ];
  return <main>
    <nav className="sticky top-0 z-40 border-b border-[#edf1ec] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-black text-[#124f2b]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#16833d] text-white"><Leaf size={20}/></span>PashuCare <span className="hidden text-[#16833d] sm:inline">Quantum</span></Link>
        <div className="hidden items-center gap-7 text-sm font-semibold text-[#4d5c50] md:flex"><a href="#features">Features</a><a href="#how">How It Works</a><a href="#about">About</a></div>
        <div className="flex items-center gap-2"><Link href="/login" className="px-3 py-2 text-sm font-bold text-[#26382b]">Login</Link><Link href="/register" className="btn-primary py-2.5">Get Started</Link></div>
      </div>
    </nav>
    <section className="overflow-hidden">
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dceadc] bg-[#eff8f1] px-3 py-1.5 text-sm font-bold text-[#16743a]"><Leaf size={15}/> Intelligent livestock care</div>
          <h1 className="max-w-xl text-5xl font-black leading-[1.08] tracking-tight text-[#14331f] md:text-6xl">Smarter Livestock Healthcare. <span className="text-[#16833d]">Healthier Farms.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#627066]">An intelligent livestock healthcare platform combining AI-powered health monitoring, vaccination management, and quantum-inspired scheduling.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/register" className="btn-primary px-6 py-3.5">Get Started <ArrowRight size={18}/></Link><a href="#features" className="rounded-xl border border-[#d9e2da] bg-white px-6 py-3.5 font-bold text-[#31513a]">Explore Features</a></div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[40px] bg-[#edf6ed]"></div>
          <img className="relative h-[480px] w-full rounded-[28px] object-cover shadow-2xl" src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=85" alt="Healthy cows in a green farm"/>
          <div className="absolute bottom-6 left-6 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl"><p className="text-xs font-bold uppercase text-[#7a897e]">Farm health</p><p className="mt-1 text-2xl font-black text-[#16833d]">96% Healthy</p></div>
        </div>
      </div>
    </section>
    <section id="features" className="bg-white py-20"><div className="mx-auto max-w-7xl px-5"><div className="mb-10 text-center"><p className="text-sm font-black uppercase tracking-widest text-[#16833d]">Platform features</p><h2 className="mt-3 text-4xl font-black">Everything your farm needs</h2></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{features.map(([Icon,title,copy]) => {const I=Icon as typeof Leaf; return <div className="card p-7" key={String(title)}><div className="grid h-12 w-12 place-items-center rounded-xl bg-[#edf7ef] text-[#16833d]"><I size={24}/></div><h3 className="mt-5 text-xl font-extrabold">{String(title)}</h3><p className="mt-2 leading-7 text-[#69766c]">{String(copy)}</p></div>})}</div></div></section>
    <section id="how" className="py-20"><div className="mx-auto max-w-7xl px-5"><h2 className="text-center text-4xl font-black">How it works</h2><div className="mt-12 grid gap-3 md:grid-cols-6">{["Animal Registration","Health Data","AI Analysis","Vaccination","Optimization","Results"].map((step,i)=><div className="card p-5 text-center" key={step}><div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#16833d] text-sm font-black text-white">{i+1}</div><p className="mt-3 font-bold">{step}</p></div>)}</div></div></section>
    <section id="about" className="bg-[#14331f] py-16 text-white"></section>
    <footer className="bg-[#0d2617] py-10 text-[#bdcbbf]"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 px-5"><div><p className="font-black text-white">PashuCare Quantum</p><p className="mt-2 text-sm">Contact: hello@pashucare.in</p></div><p className="max-w-md text-sm">Prototype educational platform. Health assessments do not replace professional veterinary advice.</p></div></footer>
  </main>
}
