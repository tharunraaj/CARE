import * as THREE from "three";

// Profiles run from the bottom of each piece to its top, in millimetres.
export function createSerum() {
  const bottle = new THREE.Group();
  function revolve(points: number[][], color:string, roughness:number, metalness=0) {
    const geo=new THREE.LatheGeometry(points.map(([r,y])=>new THREE.Vector2(r,y)),128);
    const mat=new THREE.MeshPhysicalMaterial({color,roughness,metalness,clearcoat:0.4});
    const part=new THREE.Mesh(geo,mat);
    bottle.add(part);
    return part;
  }
  revolve([[0,0],[15,0],[17,0.4],[18,1.5],[18.3,3],[18.3,53],[18,56],[17,58],[15,60],[11,62],[9,63],[9,67],[0,67]],"#45522c",.25);
  revolve([[0,65],[10,65],[11.2,65.6],[11.2,68],[10,68.5],[0,68.5]],"#d6b971",.21,.78);
  revolve([[0,68.5],[11,68.5],[11.2,69],[11.2,84],[10.8,85],[0,85]],"#233124",.34);
  const ridge=new THREE.CylinderGeometry(.19,.19,14,6);
  const material=new THREE.MeshStandardMaterial({color:"#37402f",roughness:.48});
  const ribs=new THREE.InstancedMesh(ridge,material,96);
  for(let i=0;i<96;i++){
    const a=i*Math.PI/48;
    ribs.setMatrixAt(i,new THREE.Matrix4().makeTranslation(Math.sin(a)*11.2,76.5,Math.cos(a)*11.2));
  }
  bottle.add(ribs);
  revolve([[0,85],[7,85],[6.5,86],[5.5,87],[5,89],[5,102],[4.6,104],[3.4,105.6],[2,106.5],[0,107]],"#eee9d9",.67);
  const paper=document.createElement("canvas");
  paper.width=2048;paper.height=768;
  const ctx=paper.getContext("2d")!;
  ctx.fillStyle="#f6f1de";ctx.fillRect(0,0,2048,768);
  ctx.fillStyle="#173f2d";ctx.textAlign="center";
  function print(str:string,y:number,size:number,x=1024){
    ctx.font=size+"px Georgia, serif";ctx.fillText(str,x,y);
  }
  print("C A R E",202,102);print("Botanical",370,60);print("Serum",442,62);
  print("Nº 01",568,34);print("30 ml    /    1 fl oz",676,29);
  print("CARE",308,50,250);print("STUDIO EDITION",404,26,250);
  const tex=new THREE.CanvasTexture(paper);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  const wrap=new THREE.Mesh(new THREE.CylinderGeometry(18.44,18.44,43,128,1,true,Math.PI),new THREE.MeshStandardMaterial({map:tex,roughness:.82}));
  wrap.position.y=30;bottle.add(wrap);
  return bottle;
}
