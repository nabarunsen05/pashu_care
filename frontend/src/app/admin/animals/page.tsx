"use client";
import DashboardShell from "@/components/DashboardShell";
export default function AdminAnimals(){return <DashboardShell role="admin" title="Platform Animals"><div className="card p-5"><p className="font-black">Registered animal inventory</p>{["PC-001 • Ganga • Cow","PC-002 • Nandi • Buffalo","PC-003 • Lali • Goat"].map(a=><div className="mt-3 flex justify-between rounded-xl border border-[#edf0ec] p-3 text-sm" key={a}><b>{a}</b><button className="font-bold text-[#16833d]">View</button></div>)}</div></DashboardShell>}
