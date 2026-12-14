"use client";
import DashboardShell from "@/components/DashboardShell";
export default function AdminAppointments(){return <DashboardShell role="admin" title="Appointments"><div className="card p-5">{["Dr. Meera • Ganga • Confirmed","Dr. Meera • Nandi • Pending"].map(a=><div className="mt-3 rounded-xl border border-[#edf0ec] p-4" key={a}><p className="font-bold">{a}</p></div>)}</div></DashboardShell>}
