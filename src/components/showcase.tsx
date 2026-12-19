"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import {Component,useEffect,useState,type ReactNode} from "react";
import {ArrowDown, ArrowUpRight, Rotate3D} from "lucide-react";
import {CareLogo} from "./brand";
import {WaterBackground} from "./water";
import {CareDock} from "./navigation";
import TrueFocus from "./bits/TrueFocus";
import ScrollReveal from "./bits/ScrollReveal";

const Viewer=dynamic(()=>import("./bits/ModelViewer"),{ssr:false});
class ViewerGuard extends Component<{children:ReactNode},{failed:boolean}> {
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?<div className="photo-backup" role="img" aria-label="Botanical serum"/>:this.props.children;}
}
function Product(){
 const [ready,setReady]=useState(false);
 return <div className="product-stage">
  <div className="pool"/>
  <div className="model">
    <ViewerGuard><Viewer url="care-serum" width="100%" height="100%" fit={.88} intro="fade" zoom={false}
       autoRotate={false} startAngle={-4} tilt={6} float={.56} hoverTilt={.08} shadow={false}
       onModelLoaded={()=>setReady(true)}/></ViewerGuard>
  </div>
  <span className="model-note">{ready?<><Rotate3D size={18}/> Drag to rotate</>:"Botanical serum"}</span>
 </div>;
}
const chapters=[
 ["profile","My Profile","Tell CARE about your skin, hair and the ingredients you avoid.",2],
 ["shelf","My Shelf","Browse your products and take a closer look at each label.",0],
 ["routine","My Routine","Arrange your morning, evening and weekly steps.",1]
] as const;
export function Showcase(){
 const [stage,set]=useState("start");
 useEffect(()=>{
   const skip=matchMedia("(prefers-reduced-motion: reduce)").matches;
   const begin=setTimeout(()=>set(skip?"ready":"draw"),0);
   const hold=setTimeout(()=>set(s=>s==="draw"?"hold":s),2770);
   const end=setTimeout(()=>set("ready"),3350);
   return ()=>{clearTimeout(begin);clearTimeout(hold);clearTimeout(end)};
 },[]);
 if(stage!=="ready")return <main className={"opening "+stage}><WaterBackground/><div className="identity"><CareLogo draw={stage==="draw"}/></div><button className="skip" onClick={()=>set("ready")}>Skip intro ↗</button></main>;
 return <main className="showcase">
  <header className="show-top"><CareLogo/><a href="#explore">How it works <ArrowDown size={15}/></a></header>
  <section className="hero-care">
   <div className="hero-copy">
    <div className="eyeline">Personal care organiser</div>
    <div role="heading" aria-level={1}><TrueFocus sentence="Your shelf.|In focus." separator="|" blurAmount={1.6} focusScale={1.015}
      animationDuration={.68} pauseBetweenAnimations={2.25} borderColor="#858e63" glowColor="transparent" cornerSize={15} unfocusedOpacity={.82}/></div>
    <p>See what’s in your products and build a daily routine with what you already own.</p>
    <Link className="open-shelf" href="/preview">Explore my shelf <ArrowUpRight size={20}/></Link>
   </div>
   <Product/>
  </section>
  <section id="explore">
   <ScrollReveal mode="enter" effect="rise" baseRotation={0} blurStrength={3}>How does a new product fit into your day?</ScrollReveal>
   <div className="chapters">{chapters.map(([slug,label,copy,id])=><Link key={slug} href={"/preview?view="+slug}>
    <div style={{backgroundImage:"url(/still"+id+".webp)"}}/>
    <h3>{label}<ArrowUpRight/></h3><p>{copy}</p>
   </Link>)}</div>
  </section><CareDock demo="home"/>
 </main>;
}
