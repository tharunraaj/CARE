"use client";
import Link from "next/link";
import {usePathname,useRouter} from "next/navigation";
import {CircleUserRound,ShelvingUnit,CalendarDays,ArrowUpLeft} from "lucide-react";
import {CareLogo} from "./brand";
import {Logout} from "./auth-form";
import Dock from "./bits/Dock";

const pages=[["profile","Profile",CircleUserRound],["shelf","Shelf",ShelvingUnit],["routine","Routine",CalendarDays]] as const;
export function CareDock({demo}:{demo?:string}){
 const path=usePathname(),router=useRouter();
 const current=demo||path.slice(1);
 return <Dock className="care-dock" baseItemSize={62} panelHeight={78} gap={9} magnification={79}
   roundness={.83} theme="light" showLabels={false} showIndicators={false} accentColor="#526844"
   items={pages.map(([slug,label,Icon])=>({
     label,active:slug===current,className:slug===current?"selected":"",
     icon:<span className="dock-symbol"><Icon size={22}/>{label}</span>,
     onClick:()=>router.push(demo?"/preview?view="+slug:"/"+slug)
   }))}/>;
}
export function AppNavigation({demo}:{demo?:string}){
 return <><header className="mast"><div>
 <Link className="home" href="/"><CareLogo/></Link>
 {demo?<Link className="exit" href="/"><ArrowUpLeft size={16}/>Home</Link>:<Logout/>}
 </div></header><CareDock demo={demo}/></>;
}
