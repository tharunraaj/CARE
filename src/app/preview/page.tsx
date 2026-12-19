import {PageIntro} from "@/components/page-intro";
import {AppNavigation} from "@/components/navigation";
import {ProfileForm} from "@/components/profile-form";
import {ShelfView} from "@/components/shelf-view";
import {RoutineEditor} from "@/components/routine-editor";
import {groups,initial,type Choice,type Group,type Period} from "@/lib/routine";
import type {Owned} from "@/lib/shelf";
import {fields} from "@/lib/profile";
export const metadata={robots:{index:false,follow:false}};
const examples:[string,Group,Period,number][]=[
 ["Gentle face wash","skincare","morning",0],
 ["Hydrating serum","skincare","evening",2],
 ["Daily body lotion","body-care","morning",3],
 ["Nourishing hair mask","haircare","weekly",1]
];
const owned:Owned[]=examples.map(([name,category],i)=>({
 id:"00000000-0000-4000-8000-00000000000"+i,custom_name:name,category_slug:category,
 products:null,product_id:null,custom_ingredients:null,custom_barcode:null,notes:null
}));
const choices:Choice[]=examples.map(([name,category,period,n],i)=>({
 id:owned[i].id,item:{id:owned[i].id,name,category_slug:category,brand:null,barcode:null,size_text:null,image_url:"/still"+n+".webp"},
 category,periods:[period],purpose:name,rank:i,directions:["Follow the directions on your own package."],
 min:period==="weekly"?1:7,max:period==="weekly"?3:7,optional:false,reason:"",alternative:"Sample step",warnings:[],blocked:"",source:null,score:0
}));
export default async function Preview({searchParams}:{searchParams:Promise<{view?:string}>}){
 const {view}=await searchParams;
 const active=view==="profile"||view==="routine"?view:"shelf";
 const values=Object.fromEntries(fields.map(f=>[f,""]));
 return <><AppNavigation demo={active}/><main className="account sample">
 <aside>Interactive preview · Sample data resets when you leave this page.</aside>
 {active==="profile"?<><PageIntro page="Profile"/><ProfileForm preview email="demo@example.com" initial={{...values,full_name:"Mira",skinType:"Combination",skinGoals:"Hydration"}}/></>:
 active==="routine"?<RoutineEditor preview state={{choices,drafts:choices.map(c=>initial(c,c.periods[0])),saved:false,method:"rules",skipped:0}}/>:
 <ShelfView preview owned={owned} catalogue={[]} development={false} categories={Object.entries(groups).map(([slug,name])=>({slug,name,parent_slug:null}))}/>}
 </main></>
}
