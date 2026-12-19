"use client";

import {useRef} from "react";
import {Leaf, Sun, Flower2} from "lucide-react";

const sections = {
  Shelf: [Leaf, "Your collection", "Find a product or add something new."],
  Routine: [Sun, "Daily rituals", "Plan your mornings, evenings and week ahead."],
  Profile: [Flower2, "Personal details", "Set your preferences for a routine that fits you."]
} as const;

export function PageIntro({page}:{page:keyof typeof sections}) {
  const [Icon, label, copy] = sections[page];
  const ref = useRef<HTMLElement>(null);
  return <section className={"intro intro-"+page} ref={ref}
    onPointerMove={e=>{
      if(e.pointerType!=="mouse")return;
      const box=e.currentTarget.getBoundingClientRect();
      ref.current?.style.setProperty("--glint", (e.clientX-box.left)+"px");
    }}>
    <div className="intro-text">
      <span><Icon size={16}/>{label}</span>
      <h1>My <em>{page}</em></h1>
      <p>{copy}</p>
    </div>
    <div className="lens" aria-hidden="true"><i/></div>
  </section>;
}
