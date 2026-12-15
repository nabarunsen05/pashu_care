"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Leaf } from "lucide-react";

export default function RegisterPage(){const router=useRouter();const [form,setForm]=useState({name:"",email:"",password:"",role:"farmer"});const [error,setError]=useState("");
 async function submit(e:React.FormEvent){
  e.preventDefault();setError("");
  if(form.password.length<6){setError("Password must contain at least 6 characters");return}
  try{
   const res=await fetch("http://localhost:8000/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
   if(!res.ok)throw new Error(await res.text());
   const user=await res.json();
   localStorage.setItem("pashucare_user",JSON.stringify(user));
   router.push(form.role==="veterinarian"?"/vet/dashboard":form.role==="admin"?"/admin/dashboard":"/farmer/dashboard")
  }catch(err){
   if(err instanceof TypeError&&err.message==="Failed to fetch"){
    setError("Cannot reach the API. Start the backend with `npm run dev:api` in another terminal.");
    return
   }
   setError(err instanceof Error?err.message:"Registration failed")
  }
 }
 return <main className="grid min-h-screen place-items-center bg-[#f5f8f4] p-5"><div className="card w-full max-w-lg p-7"><Link href="/" className="flex items-center gap-2 text-xl font-black text-[#124f2b]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#16833d] text-white"><Leaf size={19}/></span>PashuCare Quantum</Link><h1 className="mt-6 text-3xl font-black">Create your account</h1><p className="mt-2 text-[#718075]">Choose a role and start managing livestock care.</p><form onSubmit={submit} className="mt-6 space-y-4"><div><label className="mb-1.5 block text-sm font-bold">Full name</label><input className="input" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div><div><label className="mb-1.5 block text-sm font-bold">Email address</label><input className="input" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div><div><label className="mb-1.5 block text-sm font-bold">Password</label><input className="input" type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></div><div><label className="mb-1.5 block text-sm font-bold">Account role</label><select className="input" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option value="farmer">Farmer</option><option value="veterinarian">Veterinarian</option><option value="admin">Administrator</option></select></div>{error&&<p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}<button className="btn-primary w-full" type="submit">Create account</button></form><p className="mt-5 text-center text-sm text-[#718075]">Already have an account? <Link href="/login" className="font-bold text-[#16833d]">Sign in</Link></p></div></main>
}
