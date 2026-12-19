"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {CircleUserRound,ShelvingUnit,CalendarDays,ArrowUpRight} from "lucide-react";
import {CareLogo} from "./brand";
import {Logout} from "./auth-form";

const pages=[["profile","My Profile",CircleUserRound],["shelf","My Shelf",ShelvingUnit],["routine","My Routine",CalendarDays]] as const;
export function AppNavigation({demo}:{demo?:string}){
 const path=usePathname();
 const current=demo||path.slice(1);
 return <header className="mast"><div>
 <Link className="home" href={demo?"/preview":"/profile"}><CareLogo/></Link>
 <nav aria-label="Main" data-active={current}><span aria-hidden="true" className="slider"/>{pages.map(([slug,label,Icon])=>
 <Link key={slug} href={demo?"/preview?view="+slug:"/"+slug} aria-current={current===slug?"page":undefined}>
 <Icon size={17}/>{label}</Link>)}</nav>
 {demo?<Link className="exit" href="/login">Exit preview <ArrowUpRight size={16}/></Link>:<Logout/>}
 </div></header>;
}
